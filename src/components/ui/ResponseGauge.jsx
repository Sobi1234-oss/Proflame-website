/** Boiler-pressure style gauge with a needle that sweeps back and forth. */
export default function ResponseGauge() {
  return (
    <div className="rgauge">
      <div className="rgauge-top">
        <span>Boiler Pressure</span>
        <span className="live">Live Status</span>
      </div>
      <svg viewBox="0 0 130 75" className="rgauge-svg" aria-hidden="true">
        <path d="M10,65 A55,55 0 0,1 120,65" fill="none" stroke="#22314f" strokeWidth="10" strokeLinecap="round" />
        <path d="M10,65 A55,55 0 0,1 45,13" fill="none" stroke="#4ade80" strokeWidth="10" strokeLinecap="round" />
        <path d="M45,13 A55,55 0 0,1 85,13" fill="none" stroke="#f5b400" strokeWidth="10" strokeLinecap="round" />
        <path d="M85,13 A55,55 0 0,1 120,65" fill="none" stroke="#e0262b" strokeWidth="10" strokeLinecap="round" />
        <line x1="65" y1="65" x2="65" y2="16" stroke="#fff" strokeWidth="3" strokeLinecap="round" className="rgauge-needle" />
        <circle cx="65" cy="65" r="6" fill="#0c1a3d" stroke="#fff" strokeWidth="2" />
      </svg>
      <div className="rgauge-reading">
        <b>58 MIN</b>
        <span>AVG EMERGENCY RESPONSE IN THE GREEN</span>
      </div>
    </div>
  );
}
