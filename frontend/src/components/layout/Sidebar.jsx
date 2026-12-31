import crest from "./mkce-crest.png";
import collegeName from "./mkce-name.png";

const icons = {
  Dashboard: <path d="M12 3 3 10.5V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.5z" />,
  Learning: <path d="M6 3h13a1 1 0 0 1 1 1v13H7a1 1 0 0 0 0 2h13v2H7a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2z" />,
  "LSRW Practice": <path d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h2v-8H5v-1a7 7 0 0 1 14 0v1h-3v8h2a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9z" />,
  Assessment: <path fillRule="evenodd" d="M9 2h6v2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3zm1.5 15 6-6L15 9.5 10.5 14 9 12.5 7.5 14z" />,
  Progress: <path d="M4 16h3v5H4zm6.5-2h3v7h-3zM17 12h3v9h-3zM3 12l7-6 4 3 4-4h-3V3h6v6h-2V7l-5 5-4-3-5 5z" />,
  Profile: <path d="M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 11c5 0 9 2.5 9 5.5V21H3v-1.5c0-3 4-5.5 9-5.5z" />,
  Logout: <path d="M5 3h8v3H7v12h6v3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm11 4 5 5-5 5v-3.5h-6v-3h6z" />,
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icons[name]}</svg>
);

const menu = ["Dashboard", "Learning", "LSRW Practice", "Assessment", "Progress", "Profile"];

export default function Sidebar({ open, active, onSelect, onClose, onLogout }) {
  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose} />

      <aside id="sidebar" className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={onClose} aria-label="Close menu">×</button>

        <div className="brand">
          <img className="logo" src={crest} alt="" />
          <img className="college-name" src={collegeName} alt="M. Kumarasamy College of Engineering" />
          <h1>Talk via KR</h1>
          <p>Learn • Practice • Excel</p>
        </div>

        <nav className="menu" aria-label="Main">
          {menu.map((item) => (
            <button
              key={item}
              className={`menu-item ${active === item ? "active" : ""}`}
              aria-current={active === item ? "page" : undefined}
              aria-label={item}
              title={item}
              onClick={() => onSelect(item)}
            >
              <Icon name={item} />
              <span>{item}</span>
            </button>
          ))}
        </nav>

        <button className="menu-item logout" aria-label="Logout" title="Logout" onClick={onLogout}>
          <Icon name="Logout" />
          <span>Logout</span>
        </button>

        <svg className="wave" viewBox="0 0 245 140" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90C45 35 100 85 155 70S220 20 245 0v140H0z" />
          <path d="M0 125c35-60 90-45 130-20s80 15 115-5v40H0z" />
        </svg>
      </aside>
    </>
  );
}