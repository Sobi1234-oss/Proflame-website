import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import CTABanner from '../components/layout/CTABanner';
import services from '../data/services';
import pricing from '../data/pricing';
import { site } from '../data/site';
import {
  CALENDAR_DEMO_MODE,
  createAppointment,
  getAvailability,
  upcomingDays,
} from '../api/calendar';
import {
  PAYMENT_DEMO_MODE,
  confirmPayment,
  createPaymentIntent,
  formatGBP,
} from '../api/payments';

const STEPS = ['Service', 'Date & time', 'Your details', 'Payment'];

const EMPTY_DETAILS = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  address: '',
  postcode: '',
  notes: '',
};

export default function Booking() {
  const [params] = useSearchParams();
  const days = useMemo(() => upcomingDays(14), []);

  const [step, setStep] = useState(0);
  const [serviceSlug, setServiceSlug] = useState(params.get('service') || services[0].slug);
  const [tier, setTier] = useState(params.get('tier') || pricing[0].tier);
  const [date, setDate] = useState(days[0].value);
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slot, setSlot] = useState(null);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [errors, setErrors] = useState({});
  const [payMethod, setPayMethod] = useState('card');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const chosenService = services.find((s) => s.slug === serviceSlug);
  const chosenTier = pricing.find((p) => p.tier === tier);
  const deposit = payMethod === 'card' ? chosenTier.amount : 0;

  // Load availability whenever the date changes and we are on the slot step.
  useEffect(() => {
    if (step !== 1) return;
    let cancelled = false;
    setSlotsLoading(true);
    setError('');
    getAvailability(date)
      .then((res) => {
        if (!cancelled) setSlots(res);
      })
      .catch(() => {
        if (!cancelled) setError('Could not load available times. Please try another date or call us.');
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [date, step]);

  const setField = (key) => (e) => {
    setDetails((d) => ({ ...d, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: null }));
  };

  const validateDetails = () => {
    const next = {};
    ['firstName', 'lastName', 'phone', 'address', 'postcode'].forEach((k) => {
      if (!details[k].trim()) next[k] = 'Required';
    });
    if (details.email && !/^\S+@\S+\.\S+$/.test(details.email)) next.email = 'Enter a valid email';
    if (details.phone && !/^[\d\s+()-]{7,}$/.test(details.phone)) next.phone = 'Enter a valid number';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    setError('');
    if (step === 1 && !slot) return setError('Pick a time slot to continue.');
    if (step === 2 && !validateDetails()) return;
    setStep((s) => Math.min(s + 1, 3));
  };
  const back = () => {
    setError('');
    setStep((s) => Math.max(s - 1, 0));
  };

  const formatCardNumber = (v) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const submitBooking = async () => {
    setError('');
    if (payMethod === 'card') {
      const digits = card.number.replace(/\s/g, '');
      if (digits.length < 15) return setError('Enter a valid card number.');
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) return setError('Enter the expiry as MM/YY.');
      if (card.cvc.length < 3) return setError('Enter the 3-digit security code.');
    }

    setProcessing(true);
    try {
      let paymentId = null;

      if (payMethod === 'card') {
        const intent = await createPaymentIntent({
          amount: chosenTier.amount,
          metadata: { service: chosenService.title, tier, date, time: slot?.time },
        });
        const paid = await confirmPayment({ intentId: intent.id, card });
        paymentId = paid.id;
      }

      const appt = await createAppointment({
        service: chosenService.title,
        serviceSlug,
        tier,
        date,
        time: slot.time,
        slotId: slot.id,
        customer: details,
        payment: { method: payMethod, amount: payMethod === 'card' ? chosenTier.amount : 0, id: paymentId },
      });

      setConfirmation(appt);
    } catch (e) {
      setError(e.message || 'Something went wrong. Please call us and we will book you in.');
    } finally {
      setProcessing(false);
    }
  };

  const chosenDay = days.find((d) => d.value === date);

  /* ---------------- Confirmation ---------------- */
  if (confirmation) {
    return (
      <div className="page-enter">
        <PageHero
          eyebrow="ALL DONE"
          title="Booking confirmed"
          text="Your appointment is in the diary and an engineer has been assigned."
          crumbs={[{ label: 'Booking' }]}
        />
        <section className="section">
          <div className="container" style={{ maxWidth: 720 }}>
            <div className="wizard-card">
              <div className="success-wrap">
                <div className="tick">
                  <i className="fa-solid fa-check" />
                </div>
                <h3>See you on {chosenDay?.weekday} {chosenDay?.day} {chosenDay?.month}</h3>
                <p>
                  We have sent a confirmation to {details.email || details.phone}. If anything
                  changes, call {site.phoneDisplay} and we will move it.
                </p>
                <div className="ref-badge">
                  <span>REF</span>
                  {confirmation.reference}
                </div>

                <div className="summary" style={{ textAlign: 'left' }}>
                  <h4>Appointment details</h4>
                  <div className="summary-row">
                    <span>Service</span>
                    <b>{chosenService.title}</b>
                  </div>
                  <div className="summary-row">
                    <span>Response</span>
                    <b>{chosenTier.title}</b>
                  </div>
                  <div className="summary-row">
                    <span>Date &amp; time</span>
                    <b>
                      {chosenDay?.weekday} {chosenDay?.day} {chosenDay?.month} at {slot.time}
                    </b>
                  </div>
                  <div className="summary-row">
                    <span>Address</span>
                    <b>
                      {details.address}, {details.postcode}
                    </b>
                  </div>
                  <div className="summary-row">
                    <span>Payment</span>
                    <b>{payMethod === 'card' ? `Paid ${formatGBP(chosenTier.amount)}` : 'Pay the engineer on the day'}</b>
                  </div>
                </div>

                <div className="sd-cta-btns">
                  <Link to="/" className="btn btn-navy">
                    Back to home
                  </Link>
                  <a href={`tel:${site.phone}`} className="btn btn-ghost">
                    <i className="fa-solid fa-phone" /> Call us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <CTABanner />
      </div>
    );
  }

  /* ---------------- Wizard ---------------- */
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="BOOK AN ENGINEER"
        title="Book Your Appointment"
        text="Choose your service, pick a slot from our live calendar and confirm. It takes about a minute."
        crumbs={[{ label: 'Booking' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          {/* Step indicator */}
          <Reveal className="steps">
            {STEPS.map((label, i) => (
              <div key={label} style={{ display: 'contents' }}>
                <div className={`step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                  <div className="step-dot">{i < step ? <i className="fa-solid fa-check" /> : i + 1}</div>
                  <span className="step-label">{label}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
              </div>
            ))}
          </Reveal>

          <Reveal className="wizard-card" delay={1}>
            {error && (
              <div className="alert-err">
                <i className="fa-solid fa-triangle-exclamation" />
                {error}
              </div>
            )}

            {/* STEP 1 — service + response tier */}
            {step === 0 && (
              <>
                <h3>What do you need?</h3>
                <p className="wz-sub">Pick the service, then how quickly you need someone out.</p>

                <div className="form-field" style={{ marginBottom: 28 }}>
                  <label htmlFor="svc">Service</label>
                  <select id="svc" value={serviceSlug} onChange={(e) => setServiceSlug(e.target.value)}>
                    {services.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 12 }}>
                  Response time
                </label>
                <div className="tier-grid">
                  {pricing.map((p) => (
                    <button
                      key={p.tier}
                      type="button"
                      className={`tier ${tier === p.tier ? 'selected' : ''}`}
                      onClick={() => setTier(p.tier)}
                    >
                      <span className="t-step">{p.step}</span>
                      <b>{p.title}</b>
                      <p>{p.text}</p>
                      <span className="t-price">{p.price}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* STEP 2 — calendar */}
            {step === 1 && (
              <>
                <h3>Pick a date and time</h3>
                <p className="wz-sub">
                  {CALENDAR_DEMO_MODE
                    ? 'Slots shown are sample availability — connect the calendar API to show live times.'
                    : 'Live availability from our engineers’ diary.'}
                </p>

                <div className="day-scroll">
                  {days.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      className={`day-pill ${date === d.value ? 'selected' : ''}`}
                      onClick={() => {
                        setDate(d.value);
                        setSlot(null);
                      }}
                    >
                      <div className="dw">{d.isToday ? 'Today' : d.weekday}</div>
                      <div className="dd">{d.day}</div>
                      <div className="dm">{d.month}</div>
                    </button>
                  ))}
                </div>

                {slotsLoading ? (
                  <div className="loading-slots">
                    <span className="spinner dark" /> Loading available times…
                  </div>
                ) : (
                  <div className="slot-grid">
                    {slots.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`slot ${slot?.id === s.id ? 'selected' : ''}`}
                        disabled={!s.available}
                        onClick={() => setSlot(s)}
                      >
                        {s.time}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* STEP 3 — details */}
            {step === 2 && (
              <>
                <h3>Where are we coming to?</h3>
                <p className="wz-sub">We only use these details to confirm and attend the job.</p>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="b-fn">First name</label>
                    <input id="b-fn" className={errors.firstName ? 'invalid' : ''} value={details.firstName} onChange={setField('firstName')} placeholder="John" />
                    {errors.firstName && <span className="err">{errors.firstName}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="b-ln">Last name</label>
                    <input id="b-ln" className={errors.lastName ? 'invalid' : ''} value={details.lastName} onChange={setField('lastName')} placeholder="Smith" />
                    {errors.lastName && <span className="err">{errors.lastName}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="b-ph">Phone</label>
                    <input id="b-ph" type="tel" className={errors.phone ? 'invalid' : ''} value={details.phone} onChange={setField('phone')} placeholder="07xxx xxxxxx" />
                    {errors.phone && <span className="err">{errors.phone}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="b-em">Email</label>
                    <input id="b-em" type="email" className={errors.email ? 'invalid' : ''} value={details.email} onChange={setField('email')} placeholder="you@example.com" />
                    {errors.email && <span className="err">{errors.email}</span>}
                  </div>
                  <div className="form-field full">
                    <label htmlFor="b-ad">Address</label>
                    <input id="b-ad" className={errors.address ? 'invalid' : ''} value={details.address} onChange={setField('address')} placeholder="12 Example Street, Filton" />
                    {errors.address && <span className="err">{errors.address}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="b-pc">Postcode</label>
                    <input id="b-pc" className={errors.postcode ? 'invalid' : ''} value={details.postcode} onChange={setField('postcode')} placeholder="BS34 xxx" />
                    {errors.postcode && <span className="err">{errors.postcode}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="b-fu">Fuel type</label>
                    <select id="b-fu">
                      <option>Natural Gas</option>
                      <option>LPG</option>
                      <option>Oil</option>
                    </select>
                  </div>
                  <div className="form-field full">
                    <label htmlFor="b-nt">Describe the problem</label>
                    <textarea id="b-nt" value={details.notes} onChange={setField('notes')} placeholder="No hot water, F75 fault code, boiler is a Worcester Greenstar…" />
                  </div>
                </div>
              </>
            )}

            {/* STEP 4 — payment */}
            {step === 3 && (
              <>
                <h3>Confirm and pay</h3>
                <p className="wz-sub">Check the details below, then choose how you would like to pay.</p>

                {(PAYMENT_DEMO_MODE || CALENDAR_DEMO_MODE) && (
                  <div className="demo-flag">
                    <i className="fa-solid fa-circle-info" />
                    <span>
                      Demo mode — no card is charged and no diary entry is created. Add the client's
                      payment and calendar API keys to <b>.env</b> to go live.
                    </span>
                  </div>
                )}

                <div className="summary">
                  <h4>Your booking</h4>
                  <div className="summary-row">
                    <span>Service</span>
                    <b>{chosenService.title}</b>
                  </div>
                  <div className="summary-row">
                    <span>Response</span>
                    <b>{chosenTier.title}</b>
                  </div>
                  <div className="summary-row">
                    <span>Date &amp; time</span>
                    <b>
                      {chosenDay?.weekday} {chosenDay?.day} {chosenDay?.month} at {slot?.time}
                    </b>
                  </div>
                  <div className="summary-row">
                    <span>Address</span>
                    <b>
                      {details.address}, {details.postcode}
                    </b>
                  </div>
                  <div className="summary-total">
                    <span>{payMethod === 'card' ? 'Pay now' : 'Pay on the day'}</span>
                    <span className="amt">{formatGBP(chosenTier.amount)}</span>
                  </div>
                </div>

                <div className="pay-toggle">
                  <button type="button" className={`pay-opt ${payMethod === 'card' ? 'selected' : ''}`} onClick={() => setPayMethod('card')}>
                    <i className="fa-solid fa-credit-card" />
                    <b>Pay by card now</b>
                    <span>Secures your slot immediately</span>
                  </button>
                  <button type="button" className={`pay-opt ${payMethod === 'engineer' ? 'selected' : ''}`} onClick={() => setPayMethod('engineer')}>
                    <i className="fa-solid fa-hand-holding-dollar" />
                    <b>Pay the engineer</b>
                    <span>Card or cash on completion</span>
                  </button>
                </div>

                {payMethod === 'card' && (
                  <div className="form-grid">
                    <div className="form-field full">
                      <label htmlFor="c-name">Name on card</label>
                      <input id="c-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} placeholder="J Smith" autoComplete="cc-name" />
                    </div>
                    <div className="form-field full">
                      <label htmlFor="c-num">Card number</label>
                      <input
                        id="c-num"
                        inputMode="numeric"
                        value={card.number}
                        onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                        placeholder="4242 4242 4242 4242"
                        autoComplete="cc-number"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="c-exp">Expiry</label>
                      <input id="c-exp" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} placeholder="MM/YY" autoComplete="cc-exp" />
                    </div>
                    <div className="form-field">
                      <label htmlFor="c-cvc">Security code</label>
                      <input id="c-cvc" inputMode="numeric" maxLength={4} value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '') })} placeholder="123" autoComplete="cc-csc" />
                    </div>
                    <div className="form-note">
                      <i className="fa-solid fa-lock" />
                      Card details are sent straight to the payment provider — they never touch our
                      servers.
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Navigation */}
            <div className="wizard-nav">
              {step > 0 ? (
                <button className="btn btn-ghost" onClick={back} type="button" disabled={processing}>
                  <i className="fa-solid fa-arrow-left" /> Back
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <button className="btn btn-red" onClick={next} type="button">
                  Continue <i className="fa-solid fa-arrow-right" />
                </button>
              ) : (
                <button className="btn btn-red" onClick={submitBooking} type="button" disabled={processing}>
                  {processing ? (
                    <>
                      <span className="spinner" /> Confirming…
                    </>
                  ) : (
                    <>
                      {payMethod === 'card' ? `Pay ${formatGBP(chosenTier.amount)} & confirm` : 'Confirm booking'}
                      <i className="fa-solid fa-arrow-right" />
                    </>
                  )}
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <FeaturesStrip />
      <CTABanner
        title="Would rather just talk to someone?"
        text="Our team answers the phone 24 hours a day, including weekends and bank holidays."
      />
    </div>
  );
}
