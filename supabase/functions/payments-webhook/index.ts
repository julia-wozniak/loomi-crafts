import { createClient } from "npm:@supabase/supabase-js@2";
import { type StripeEnv, verifyWebhook } from "../_shared/stripe.ts";

let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
  }
  return _supabase;
}

async function markOrder(orderId: string | undefined, status: string) {
  if (!orderId) {
    console.error("No orderId in session metadata");
    return;
  }
  const { error } = await getSupabase()
    .from("orders")
    .update({ status })
    .eq("id", orderId);
  if (error) console.error(`Failed to mark order ${orderId} as ${status}:`, error.message);
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      // Delayed-notification methods fire this on submit, not settlement.
      if (session.payment_status !== "unpaid") {
        await markOrder(session.metadata?.orderId, "paid");
      }
      break;
    }
    case "checkout.session.async_payment_succeeded":
      await markOrder(event.data.object?.metadata?.orderId, "paid");
      break;
    case "checkout.session.async_payment_failed":
      await markOrder(event.data.object?.metadata?.orderId, "payment_failed");
      break;
    default:
      console.log("Unhandled event:", event.type);
  }
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  const rawEnv = new URL(req.url).searchParams.get("env");
  if (rawEnv !== "sandbox" && rawEnv !== "live") {
    console.error("Webhook received with invalid or missing env query parameter:", rawEnv);
    return new Response(JSON.stringify({ received: true, ignored: "invalid env" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
  const env: StripeEnv = rawEnv;
  try {
    await handleWebhook(req, env);
    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Webhook error:", e);
    return new Response("Webhook error", { status: 400 });
  }
});
