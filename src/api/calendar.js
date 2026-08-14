/* ─────────────────────────────────────────────────────────────────────────
   CALENDAR API
   Drop the client's endpoint into .env as VITE_CALENDAR_API_URL and this
   file starts talking to the real service. Until then it returns realistic
   demo slots so the booking flow is fully clickable.

   Expected shape of the real API:
     GET  {BASE}/availability?date=YYYY-MM-DD   ->  { slots: [{id,time,available}] }
     POST {BASE}/appointments                   ->  { id, reference, status }
   ───────────────────────────────────────────────────────────────────────── */

const BASE = import.meta.env.VITE_CALENDAR_API_URL || '';
const KEY = import.meta.env.VITE_CALENDAR_API_KEY || '';
export const CALENDAR_DEMO_MODE = !BASE;

const headers = () => ({
  'Content-Type': 'application/json',
  ...(KEY ? { Authorization: `Bearer ${KEY}` } : {}),
});

const DEMO_TIMES = [
  '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00',
];

/** Deterministic pseudo-availability so the demo looks real but stays stable. */
function demoSlots(dateStr) {
  const seed = dateStr.split('-').reduce((a, n) => a + Number(n), 0);
  const weekend = [0, 6].includes(new Date(dateStr + 'T00:00:00').getDay());
  return DEMO_TIMES.map((time, i) => ({
    id: `${dateStr}-${time}`,
    time,
    available: weekend ? (seed + i) % 3 !== 0 : (seed + i * 3) % 4 !== 0,
  }));
}

/** Returns the bookable slots for a given YYYY-MM-DD date. */
export async function getAvailability(dateStr) {
  if (CALENDAR_DEMO_MODE) {
    await new Promise((r) => setTimeout(r, 450));
    return demoSlots(dateStr);
  }
  const res = await fetch(`${BASE}/availability?date=${encodeURIComponent(dateStr)}`, {
    headers: headers(),
  });
  if (!res.ok) throw new Error(`Availability lookup failed (${res.status})`);
  const data = await res.json();
  return data.slots || data;
}

/** Creates the appointment once details, slot and payment are confirmed. */
export async function createAppointment(payload) {
  if (CALENDAR_DEMO_MODE) {
    await new Promise((r) => setTimeout(r, 700));
    return {
      id: 'demo_' + Math.random().toString(36).slice(2, 10),
      reference: 'PF-' + Math.floor(100000 + Math.random() * 900000),
      status: 'confirmed',
      demo: true,
    };
  }
  const res = await fetch(`${BASE}/appointments`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Could not create the appointment (${res.status})`);
  return res.json();
}

/** Next N days as { value, weekday, day, month, isToday } for the date picker. */
export function upcomingDays(count = 14) {
  const out = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push({
      value: d.toISOString().slice(0, 10),
      weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
      day: d.getDate(),
      month: d.toLocaleDateString('en-GB', { month: 'short' }),
      isToday: i === 0,
    });
  }
  return out;
}
