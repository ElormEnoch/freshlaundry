import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">🧺</span>
          <span>Fresh Laundry</span>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <Link to="/services">Services</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/booking">Book Now</Link>
          <Link to="/profile">Account</Link>
        </nav>
        <p className="footer__copy">
          © {new Date().getFullYear()} Fresh Laundry. Pickup, wash, deliver.
        </p>
      </div>
    </footer>
  );
}
