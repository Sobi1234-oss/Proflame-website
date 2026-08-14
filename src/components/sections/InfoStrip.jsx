import { infoStrip } from '../../data/site';

export default function InfoStrip() {
  return (
    <div className="info-strip">
      <div className="container">
        <div className="info-grid">
          {infoStrip.map((item) => (
            <div className="info-item" key={item.label}>
              <div className="info-icon">
                <i className={item.icon} />
              </div>
              <div>
                <b>{item.value}</b>
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
