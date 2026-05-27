import { Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

export default function TopBar() {
  const { user } = useAuth();
  return (
    <div className="top-bar">
      <div className="container top-bar__inner">
        <span className="top-bar__tagline">Ethical Research Consulting</span>
        <div className="top-bar__links">
          <Link to="/terms">Academic Integrity</Link>
          <span className="top-bar__sep" aria-hidden="true">|</span>
          <a href="mailto:support@academiscope.com">support@academiscope.com</a>
          <span className="top-bar__sep" aria-hidden="true">|</span>
          {user ? (
            <Link to="/portal" className="top-bar__portal-link top-bar__portal-link--active">
              ● My Workspace
            </Link>
          ) : (
            <Link to="/portal" className="top-bar__portal-link">
              Client Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
