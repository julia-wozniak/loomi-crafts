import { describe, expect, it } from "vitest";
import { PAYMENT_DETAILS as sitePayment } from "@/config/payment";
import { PAYMENT_DETAILS, customerEmail, shopEmail, type OrderEmailData } from "../../supabase/functions/_shared/order-email";

const order: OrderEmailData = {
  orderNumber: "LC-20261225-TEST01",
  lines: [{ title: "Klepsydra <Mini>", quantity: 2, unit_price_pln: 35 }],
  subtotal: 70,
  shipping: 12,
  total: 82,
  shippingMethod: "locker",
  customer: {
    firstName: "Anna", lastName: "Test", email: "anna@example.com", phone: null,
    addressLine1: "Testowa 1", addressLine2: null, city: "Rogowo", postalCode: "88-420", country: "PL",
    notes: "<script>x</script>",
  },
};

describe("order emails", () => {
  it("uses the same payment details as the site", () => {
    expect(PAYMENT_DETAILS).toEqual(sitePayment);
  });

  it("gives the customer everything needed to pay", () => {
    const { to, html } = customerEmail(order);
    expect(to).toEqual(["anna@example.com"]);
    for (const text of ["82,00 zł", order.orderNumber, sitePayment.blikPhone, sitePayment.bankAccount, sitePayment.recipient]) {
      expect(html).toContain(text);
    }
  });

  it("escapes customer and product text, and replies go to the customer", () => {
    const { html, reply_to } = shopEmail(order);
    expect(reply_to).toBe("anna@example.com");
    expect(html).not.toContain("<script>");
    expect(html).toContain("Klepsydra &lt;Mini&gt;");
  });
});
