import { Link } from 'react-router-dom';
import './Profile.css';

export default function Profile() {
  return (
    <div className="profile-page">
      <section className="page-hero">
        <div className="container">
          <h1>My account</h1>
          <p className="page-hero__lead">
            Manage your profile and view your orders.
          </p>
        </div>
      </section>

      <section className="profile-content">
        <div className="container container--narrow">
          <div className="profile-card">
            <div className="profile-card__avatar">👤</div>
            <h2>Welcome back</h2>
            <p className="profile-card__hint">
              Sign in or create an account to track orders and save addresses.
            </p>
            <div className="profile-card__actions">
              <button type="button" className="btn btn--primary">
                Sign in
              </button>
              <button type="button" className="btn btn--secondary">
                Create account
              </button>
            </div>
          </div>

          <div className="profile-section">
            <h2>Quick actions</h2>
            <ul className="profile-links">
              <li>
                <Link to="/booking">Schedule a pickup</Link>
              </li>
              <li>
                <Link to="/pricing">View pricing</Link>
              </li>
              <li>
                <Link to="/services">Browse services</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
