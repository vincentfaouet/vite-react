import { PageView } from '../types';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

const navItems: { label: string; page: PageView; icon: string }[] = [
  { label: 'Accueil', page: 'home', icon: '🏠' },
  { label: 'Destinations', page: 'destinations', icon: '🌍' },
  { label: 'Mes Voyages', page: 'trips', icon: '✈️' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate('home')}>
        <span className="navbar-logo">✈️</span>
        <span className="navbar-title">VoyageApp</span>
      </div>
      <ul className="navbar-links">
        {navItems.map(({ label, page, icon }) => (
          <li key={page}>
            <button
              className={`nav-link ${currentPage === page || (currentPage === 'trip-detail' && page === 'trips') ? 'active' : ''}`}
              onClick={() => onNavigate(page)}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
