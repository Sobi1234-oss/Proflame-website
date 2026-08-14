/* ─────────────────────────────────────────────────────────────────────────
   PAYMENT API
   Set VITE_PAYMENT_API_URL in .env to point at the client's payment service.
   Without it, the flow runs in demo mode and simulates a successful charge.

   Expected shape of the real API:
     POST {BASE}/create-intent  -> { clientSecret, id }        (Stripe-style)
     POST {BASE}/confirm        -> { status: 'succeeded', id }
   If the client's provider returns a hosted checkout URL instead, use
   `redirectToCheckout` below — it just needs { url } back.
   ───────────────────────────────────────────────────────────────────────── */

const BASE = import.meta.env.VITE_PAYMENT_API_URL || '';
const PUBLIC_KEY = import.meta.env.VITE_PAYMENT_PUBLIC_KEY || '';
export const PAYMENT_DEMO_MODE = !BASE;

const headers = () => ({
  'Content-Type': 'application/json',
  ...(PUBLIC_KEY ? { 'X-Public-Key': PUBLIC_KEY } : {}),
});

/** Amount in pence, e.g. £130.00 -> 13000 */
export const toMinorUnits = (pounds) => Math.round(Number(pounds) * 100);

export const formatGBP = (pounds) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(pounds);

/** Step 1 — ask the backend for a payment intent / session. */
export async function createPaymentIntent({ amount, currency = 'GBP', metadata = {} }) {
  if (PAYMENT_DEMO_MODE) {
    await new Promise((r) => setTimeout(r, 500));
    return { id: 'pi_demo_' + Date.now(), clientSecret: 'demo_secret', demo: true };
  }
  const res = await fetch(`${BASE}/create-intent`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ amount: toMinorUnits(amount), currency, metadata }),
  });
  if (!res.ok) throw new Error(`Payment could not be started (${res.status})`);
  return res.json();
}

/** Step 2 — confirm the payment. Replace with the provider SDK call if needed. */
export async function confirmPayment({ intentId, card }) {
  if (PAYMENT_DEMO_MODE) {
    await new Promise((r) => setTimeout(r, 900));
    const digits = (card?.number || '').replace(/\s/g, '');
    if (digits && digits.endsWith('0000')) {
      throw new Error('Card declined. Try a different card or pay the engineer on the day.');
    }
    return { status: 'succeeded', id: intentId, demo: true };
  }
  const res = await fetch(`${BASE}/confirm`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ intentId, card }),
  });
  if (!res.ok) throw new Error(`Payment was not completed (${res.status})`);
  return res.json();
}

/** Alternative flow — hosted checkout page. */
export async function redirectToCheckout(payload) {
  const res = await fetch(`${BASE}/checkout-session`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Checkout could not be opened');
  const { url } = await res.json();
  window.location.href = url;
}
