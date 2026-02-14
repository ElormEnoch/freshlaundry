import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__inner">
          <h1 className="hero__title">
            Fresh laundry, delivered to your door
          </h1>
          <p className="hero__lead">
            Schedule a pickup. We wash, dry, fold & deliver. Same quality you’d do at home, without the hassle.
          </p>
          <div className="hero__actions">
            <Link to="/booking" className="btn btn--primary">
              Schedule pickup
            </Link>
            <Link to="/pricing" className="btn btn--secondary">
              View pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why choose us</h2>
          <ul className="features__grid">
            <li className="feature-card">
              <span className="feature-card__icon">📦</span>
              <h3>Free pickup & delivery</h3>
              <p>We collect and return your laundry at a time that suits you.</p>
            </li>
            <li className="feature-card">
              <span className="feature-card__icon">✨</span>
              <h3>Quality care</h3>
              <p>Gentle detergents, proper sorting, and careful folding every time.</p>
            </li>
            <li className="feature-card">
              <span className="feature-card__icon">📱</span>
              <h3>Track your order</h3>
              <p>See status in the app from pickup to delivery.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Ready to get started?</h2>
          <p>Book your first pickup in under a minute.</p>
          <Link to="/booking" className="btn btn--primary btn--large">
            Book now
          </Link>
        </div>
      </section>
    </div>
  );
}
