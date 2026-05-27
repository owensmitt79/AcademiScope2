import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer site-footer--formal">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo logo--footer">
              <span className="logo-mark" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="4" fill="currentColor" />
                  <path d="M8 22V10h4.5c3 0 5 1.6 5 4.2 0 2.1-1.2 3.5-3.2 4l4.7 3.8H16l-4.2-3.4V22H8zm4-8.2h1.8c1.4 0 2.2-.7 2.2-1.8S15.2 10 13.8 10H12v3.8z" fill="#152a45" />
                </svg>
              </span>
              <span className="logo-name">AcademiScope</span>
            </Link>
            <p className="footer-tagline">
              Ethical research consulting for higher education. Methodology, statistics, editing,
              and instructional support—never contract cheating.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">All Services</Link></li>
              <li><Link to="/students">Student Services</Link></li>
              <li><Link to="/professors">Faculty Services</Link></li>
              <li><Link to="/pricing">Pricing & Packages</Link></li>
              <li><Link to="/portfolio">Case Studies</Link></li>
            </ul>
          </div>
          <div>
            <h4>Organization</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><a href="mailto:support@academiscope.com">support@academiscope.com</a></li>
            </ul>
          </div>
          <div>
            <h4>Policies</h4>
            <ul>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/refund">Refund Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AcademiScope. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
