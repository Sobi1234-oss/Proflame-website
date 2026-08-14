import { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import services from '../../data/services';
import { site } from '../../data/site';

const EMPTY = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  postcode: '',
  house: '',
  service: '',
  fuel: 'Natural Gas',
  manufacturer: '',
  model: '',
  fault: '',
};

const REQUIRED = ['firstName', 'lastName', 'phone', 'postcode', 'service'];

/** "Request a Callout Online" — the enquiry form from the original site. */
export default function QueryForm({ withHead = true }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | sent

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: null }));
  };

  const validate = () => {
    const next = {};
    REQUIRED.forEach((k) => {
      if (!form[k].trim()) next[k] = 'Required';
    });
    if (form.phone && !/^[\d\s+()-]{7,}$/.test(form.phone)) next.phone = 'Enter a valid number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setState('sending');
    // Point this at the client's enquiry endpoint when it is ready.
    await new Promise((r) => setTimeout(r, 900));
    setState('sent');
  };

  const cls = (k) => (errors[k] ? 'invalid' : '');

  if (state === 'sent') {
    return (
      <section className="section bg-off" id="book">
        <div className="container">
          <div className="wizard-card" style={{ maxWidth: 640, margin: '0 auto' }}>
            <div className="success-wrap">
              <div className="tick">
                <i className="fa-solid fa-check" />
              </div>
              <h3>Enquiry sent</h3>
              <p>
                Thanks {form.firstName} — we have your details. An engineer will call you on{' '}
                {form.phone} within the hour. For anything urgent, call {site.phoneDisplay} now.
              </p>
              <div className="sd-cta-btns">
                <Link to="/booking" className="btn btn-red">
                  Book a fixed time slot
                </Link>
                <button className="btn btn-ghost" onClick={() => { setForm(EMPTY); setState('idle'); }} type="button">
                  Send another enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section bg-off" id="book">
      <div className="container">
        {withHead && <SectionHead eyebrow="GET IN TOUCH" title="Request a Callout Online" />}

        <Reveal className="booking-wrap">
          <div className="booking-side">
            <div className="eyebrow">WHY BOOK WITH US</div>
            <h2>We'll Get Back to You Fast</h2>
            <p>
              Fill in the form and one of our Gas Safe registered engineers will confirm your
              appointment. For anything urgent, call us directly on {site.phoneDisplay}.
            </p>
            <ul className="booking-perks">
              <li>
                <i className="fa-solid fa-bolt" /> Reply within 1 hour, 24/7
              </li>
              <li>
                <i className="fa-solid fa-shield-halved" /> Gas Safe registered engineers
              </li>
              <li>
                <i className="fa-solid fa-tags" /> Upfront, honest pricing
              </li>
              <li>
                <i className="fa-solid fa-file-contract" /> Fully insured, guaranteed work
              </li>
            </ul>
          </div>

          <form className="booking-form" onSubmit={submit} noValidate>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="fn">First Name</label>
                <input id="fn" className={cls('firstName')} value={form.firstName} onChange={set('firstName')} placeholder="John" />
                {errors.firstName && <span className="err">{errors.firstName}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="ln">Last Name</label>
                <input id="ln" className={cls('lastName')} value={form.lastName} onChange={set('lastName')} placeholder="Smith" />
                {errors.lastName && <span className="err">{errors.lastName}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="ph">Phone Number</label>
                <input id="ph" type="tel" className={cls('phone')} value={form.phone} onChange={set('phone')} placeholder="07xxx xxxxxx" />
                {errors.phone && <span className="err">{errors.phone}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="em">Email</label>
                <input id="em" type="email" className={cls('email')} value={form.email} onChange={set('email')} placeholder="you@example.com" />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="pc">Postcode</label>
                <input id="pc" className={cls('postcode')} value={form.postcode} onChange={set('postcode')} placeholder="BS34 xxx" />
                {errors.postcode && <span className="err">{errors.postcode}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="hn">House/Flat Number</label>
                <input id="hn" value={form.house} onChange={set('house')} placeholder="e.g. 12" />
              </div>
              <div className="form-field">
                <label htmlFor="sv">Service</label>
                <select id="sv" className={cls('service')} value={form.service} onChange={set('service')}>
                  <option value="">Select service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.service && <span className="err">{errors.service}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="ft">Fuel Type</label>
                <select id="ft" value={form.fuel} onChange={set('fuel')}>
                  <option>Natural Gas</option>
                  <option>LPG</option>
                  <option>Oil</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="mf">Appliance Manufacturer</label>
                <input id="mf" value={form.manufacturer} onChange={set('manufacturer')} placeholder="Worcester Bosch, Vaillant, Baxi..." />
              </div>
              <div className="form-field">
                <label htmlFor="md">Appliance Model</label>
                <input id="md" value={form.model} onChange={set('model')} placeholder="Greenstar, EcoTec, DuoTec..." />
              </div>
              <div className="form-field full">
                <label htmlFor="fl">Description of Fault (if faulty)</label>
                <textarea id="fl" value={form.fault} onChange={set('fault')} placeholder="No hot water, F75 fault code etc." />
              </div>

              <div className="form-note">
                <i className="fa-solid fa-calendar-check" />
                Want to pick your own time slot and pay online? Use the{' '}
                <Link to="/booking" style={{ color: 'var(--red)', fontWeight: 800 }}>
                  booking page
                </Link>
                .
              </div>

              <div className="form-submit">
                <button type="submit" disabled={state === 'sending'}>
                  {state === 'sending' ? (
                    <>
                      <span className="spinner" /> Sending…
                    </>
                  ) : (
                    <>
                      Submit Query / Book Appointment <i className="fa-solid fa-arrow-right" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
