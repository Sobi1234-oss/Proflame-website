import { site } from '../../data/site';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-item">
          <i className="fa-solid fa-clock" /> 24/7 Emergency Gas Services
        </div>
        <div className="topbar-item">
          <i className="fa-solid fa-shield-halved" /> Gas Safe Registered Engineers
        </div>
        <div className="topbar-item">
          <i className="fa-solid fa-envelope" /> {site.email}
        </div>
      </div>
    </div>
  );
}
