// Response-time tiers shown on the home page and the booking page.
const pricing = [
  {
    price: '£130 inc VAT',
    step: '01 · EMERGENCY',
    title: '1 Hr / Same Day / 24 Hr',
    text: 'Burst pipe, no heat, gas smell — an engineer is on the way within the hour, day or night.',
    cta: 'Book emergency callout',
    tier: 'emergency',
    amount: 130,
  },
  {
    price: '£110 inc VAT',
    step: '02 · NEXT DAY',
    title: '8AM – 8PM, 7 Days',
    text: "Not urgent, but you don't want to wait a week. A fixed next-day slot, weekends included.",
    cta: 'Book next-day response',
    tier: 'next-day',
    amount: 110,
  },
  {
    price: '£95 inc VAT',
    step: '03 · ROUTINE',
    title: 'Annual Service & Safety Check',
    text: 'A full safety check and service, scheduled within 3–5 days. Keeps your warranty valid.',
    cta: 'Book a service',
    tier: 'routine',
    amount: 95,
  },
  {
    price: 'from £65 + VAT',
    step: '04 · VIP / OAP',
    title: 'Landlord, VIP & OAP Rates',
    text: 'Cylinder servicing and reduced-rate visits for VIP customers, landlords and OAPs.',
    cta: 'Check eligibility',
    tier: 'vip',
    amount: 65,
  },
];

export default pricing;
