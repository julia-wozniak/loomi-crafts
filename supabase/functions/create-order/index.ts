import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3.23.8";
import { customerEmail, sendEmail, shopEmail, type OrderEmailData } from "../_shared/order-email.ts";

const FREE_SHIPPING_THRESHOLD = 200;
const SHIPPING_RATES: Record<string, number> = {
  courier: 15,
  locker: 12,
  pickup: 0,
};

const BodySchema = z.object({
  items: z
    .array(
      z.object({
        handle: z.string().min(1).max(200),
        quantity: z.number().int().min(1).max(50),
      }),
    )
    .min(1)
    .max(50),
  customer: z.object({
    firstName: z.string().min(1).max(100),
    lastName: z.string().min(1).max(100),
    email: z.string().email().max(255),
    phone: z.string().max(40).optional().nullable(),
    addressLine1: z.string().min(1).max(200),
    addressLine2: z.string().max(200).optional().nullable(),
    city: z.string().min(1).max(120),
    postalCode: z.string().min(1).max(20),
    country: z.string().min(2).max(60).default("PL"),
    notes: z.string().max(1000).optional().nullable(),
  }),
  shippingMethod: z.enum(["courier", "locker", "pickup"]).default("courier"),
});

function orderNumber(): string {
  const d = new Date();
  const stamp = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `LC-${stamp}-${rand}`;
}

// The endpoint is public: stop confirming to one address after this many orders in an hour.
const MAX_CONFIRMATIONS_PER_HOUR = 5;

// deno-lint-ignore no-explicit-any
async function notify(admin: any, order: OrderEmailData) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) {
    console.error(`No emails for ${order.orderNumber}: RESEND_API_KEY is not set`);
    return;
  }
  const { count, error } = await admin
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("email", order.customer.email)
    .gt("created_at", new Date(Date.now() - 3600_000).toISOString());

  const emails = [shopEmail(order)];
  if (!error && (count ?? 0) <= MAX_CONFIRMATIONS_PER_HOUR) emails.push(customerEmail(order));

  const results = await Promise.allSettled(emails.map((e) => sendEmail(e, apiKey)));
  for (const r of results) {
    if (r.status === "rejected") console.error(`Email for ${order.orderNumber} failed:`, r.reason?.message ?? r.reason);
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const parsed = BodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return json({ error: parsed.error.flatten().fieldErrors }, 400);
    }
    const { items, customer, shippingMethod } = parsed.data;

    const admin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } },
    );

    // Optional: attach the order to a signed-in customer.
    let userId: string | null = null;
    const authHeader = req.headers.get("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const { data } = await admin.auth.getUser(authHeader.replace("Bearer ", ""));
      userId = data.user?.id ?? null;
    }

    // Prices always come from the database, never from the client.
    const handles = [...new Set(items.map((i) => i.handle))];
    const { data: products, error: productsError } = await admin
      .from("catalog_products")
      .select("handle,title_pl,price_pln,image_url,status")
      .in("handle", handles)
      .eq("status", "active");

    if (productsError) throw productsError;

    const byHandle = new Map((products ?? []).map((p) => [p.handle, p]));
    const missing = handles.filter((h) => !byHandle.has(h));
    if (missing.length > 0) {
      return json({ error: "unavailable_products", handles: missing }, 400);
    }

    const lines = items.map((item) => {
      const p = byHandle.get(item.handle)!;
      return {
        product_handle: p.handle,
        title: p.title_pl,
        image_url: p.image_url,
        unit_price_pln: Number(p.price_pln),
        quantity: item.quantity,
      };
    });

    const subtotal = lines.reduce((sum, l) => sum + l.unit_price_pln * l.quantity, 0);
    const baseShipping = SHIPPING_RATES[shippingMethod] ?? 15;
    const shipping = shippingMethod === "pickup" || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : baseShipping;
    const total = subtotal + shipping;

    const { data: order, error: orderError } = await admin
      .from("orders")
      .insert({
        order_number: orderNumber(),
        user_id: userId,
        email: customer.email,
        first_name: customer.firstName,
        last_name: customer.lastName,
        phone: customer.phone ?? null,
        address_line1: customer.addressLine1,
        address_line2: customer.addressLine2 ?? null,
        city: customer.city,
        postal_code: customer.postalCode,
        country: customer.country,
        notes: customer.notes ?? null,
        shipping_method: shippingMethod,
        subtotal_pln: subtotal,
        shipping_pln: shipping,
        total_pln: total,
        status: "pending",
      })
      .select("id,order_number,total_pln")
      .single();

    if (orderError) throw orderError;

    const { error: itemsError } = await admin
      .from("order_items")
      .insert(lines.map((l) => ({ ...l, order_id: order.id })));

    if (itemsError) throw itemsError;

    // The order is already saved, so an email problem is logged and never fails the order.
    await notify(admin, {
      orderNumber: order.order_number,
      lines,
      subtotal,
      shipping,
      total,
      shippingMethod,
      customer,
    });

    return json({
      orderNumber: order.order_number,
      subtotal,
      shipping,
      total: Number(order.total_pln),
    });
  } catch (error) {
    console.error("create-order failed:", error instanceof Error ? error.message : error);
    return json({ error: "order_failed" }, 500);
  }
});
