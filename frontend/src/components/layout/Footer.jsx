import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link aria-label="JacExplore home" className="brand footer-brand" to="/">
        <span className="brand-mark"><Compass size={19} aria-hidden="true" /></span>
        <span>Jac<span className="brand-accent">Explore</span></span>
      </Link>
      <p>Made for curious journeys across India.</p>
      <span className="footer-note">© {new Date().getFullYear()} JacExplore</span>
    </footer>
  );
}
