/**
 * A genuine CSS 3D cube (transform-style: preserve-3d) rotating on its Y axis.
 * Each face carries one of the trades — it doubles as a legend, not just decoration.
 * Hovering pauses the rotation so a face can be read.
 */
const FACES = [
  { cls: 'cf-front', icon: 'fa-solid fa-fire-flame-curved', label: 'Gas Safe' },
  { cls: 'cf-back', icon: 'fa-solid fa-droplet', label: 'Boilers' },
  { cls: 'cf-right', icon: 'fa-solid fa-temperature-three-quarters', label: 'Heating' },
  { cls: 'cf-left', icon: 'fa-solid fa-faucet-drip', label: 'Plumbing' },
  { cls: 'cf-top', icon: 'fa-solid fa-shield-halved', label: 'Certified' },
  { cls: 'cf-bottom', icon: 'fa-solid fa-clock', label: '24/7' },
];

export default function Cube3D() {
  return (
    <div className="cube-stage" aria-hidden="true">
      <div className="cube">
        {FACES.map((f) => (
          <div key={f.cls} className={`cube-face ${f.cls}`}>
            <i className={f.icon} />
            <small>{f.label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
