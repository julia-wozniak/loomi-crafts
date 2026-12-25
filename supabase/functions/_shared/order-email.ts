// Order emails: one to the shop, one to the customer with the payment details.
// No Deno-only code here, so the site's tests can import this file.

// Keep in step with src/config/payment.ts (src/test/order-email.test.ts checks it).
export const PAYMENT_DETAILS = {
  blikPhone: "+48 725 066 754",
  bankAccount: "65 1090 2835 0000 0001 3280 8744",
  recipient: "Julia Woźniak",
};

const SHOP_EMAIL = "hello@loomicrafts.com";
const FROM = `Loomi Crafts <${SHOP_EMAIL}>`;

const SHIPPING_LABELS: Record<string, string> = {
  courier: "Kurier",
  locker: "Paczkomat",
  pickup: "Odbiór osobisty",
};

export interface OrderEmailData {
  orderNumber: string;
  lines: { title: string; quantity: number; unit_price_pln: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingMethod: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    addressLine1: string;
    addressLine2?: string | null;
    city: string;
    postalCode: string;
    country: string;
    notes?: string | null;
  };
}

export interface Email {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  html: string;
}

export function escapeHtml(text: string): string {
  const map: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
  return text.replace(/[&<>"']/g, (c) => map[c]);
}

const price = (n: number) => `${n.toFixed(2).replace(".", ",")} zł`;

const wrap = (body: string) =>
  `<div style="background:#F1EEE9;padding:24px"><div style="max-width:560px;margin:0 auto;background:#FAF8F4;color:#1D1A17;padding:28px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6">${body}</div></div>`;

const heading = (text: string) =>
  `<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:24px;margin:0 0 16px">${text}</h1>`;

function summary(o: OrderEmailData): string {
  const row = (label: string, value: string, bold = false) =>
    `<tr${bold ? ' style="font-weight:bold"' : ""}><td style="padding:6px 0;border-bottom:1px solid #C8CAC4">${label}</td><td style="padding:6px 0;border-bottom:1px solid #C8CAC4;text-align:right;white-space:nowrap">${value}</td></tr>`;
  return `<table style="width:100%;border-collapse:collapse;margin:16px 0">${
    o.lines.map((l) => row(`${l.quantity} × ${escapeHtml(l.title)}`, price(l.unit_price_pln * l.quantity))).join("")
  }${row(`Dostawa: ${SHIPPING_LABELS[o.shippingMethod] ?? escapeHtml(o.shippingMethod)}`, price(o.shipping))}${
    row("Razem", price(o.total), true)
  }</table>`;
}

export function shopEmail(o: OrderEmailData): Email {
  const c = o.customer;
  const address = [c.addressLine1, c.addressLine2, `${c.postalCode} ${c.city}`, c.country].filter(Boolean).join(", ");
  return {
    from: FROM,
    to: [SHOP_EMAIL],
    reply_to: c.email,
    subject: `Nowe zamówienie ${o.orderNumber} – ${price(o.total)}`,
    html: wrap(
      heading(`Nowe zamówienie ${o.orderNumber}`) +
        "<p>Czeka na wpłatę: BLIK lub przelew.</p>" +
        summary(o) +
        `<p><strong>${escapeHtml(`${c.firstName} ${c.lastName}`)}</strong><br>${escapeHtml(address)}<br>${escapeHtml(c.email)}${
          c.phone ? `<br>${escapeHtml(c.phone)}` : ""
        }</p>` +
        (c.notes ? `<p><strong>Uwagi:</strong><br>${escapeHtml(c.notes).replace(/\n/g, "<br>")}</p>` : ""),
    ),
  };
}

export function customerEmail(o: OrderEmailData): Email {
  return {
    from: FROM,
    to: [o.customer.email],
    reply_to: SHOP_EMAIL,
    subject: `Zamówienie ${o.orderNumber} przyjęte – dane do płatności`,
    html: wrap(
      heading("Dziękuję za zamówienie") +
        `<p>Twoje zamówienie <strong>${o.orderNumber}</strong> jest zapisane. Wyślę je, gdy tylko płatność dotrze.</p>` +
        summary(o) +
        `<h2 style="font-family:Georgia,serif;font-weight:normal;font-size:19px;margin:24px 0 8px">Jak zapłacić</h2>` +
        `<p>Wybierz BLIK lub przelew.<br>Kwota: <strong>${price(o.total)}</strong><br>Tytuł płatności: <strong>${o.orderNumber}</strong></p>` +
        `<p><strong>BLIK na numer telefonu</strong><br>${PAYMENT_DETAILS.blikPhone}</p>` +
        `<p><strong>Przelew tradycyjny</strong><br>${PAYMENT_DETAILS.bankAccount}<br>Odbiorca: ${PAYMENT_DETAILS.recipient}</p>` +
        "<p>Masz pytanie? Odpowiedz na tę wiadomość.</p><p>Julia, Loomi Crafts</p>",
    ),
  };
}

/** Sends one email through Resend. Throws when Resend refuses it. */
export async function sendEmail(email: Email, apiKey: string): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
