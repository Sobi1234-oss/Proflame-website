import Reveal from '../ui/Reveal';
import { brands } from '../../data/site';

export default function Brands() {
  return (
    <div className="brands">
      <div className="container">
        <Reveal className="brands-row">
          {brands.map((b) => (
            <div className="brand-logo" key={b.name}>
              {b.icon && <i className={b.icon} />}
              {b.name}
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
