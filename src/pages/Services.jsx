import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    id: 'wash-fold',
    icon: '👕',
    title: 'Wash & fold',
    description: 'Regular laundry: we wash, dry, and fold your everyday clothes and linens.',
    details: 'Ideal for everyday wear, bedding, and towels.',
  },
  {
    id: 'dry-clean',
    icon: '🧥',
    title: 'Dry cleaning',
    description: 'Professional dry cleaning for suits, dresses, and delicate garments.',
    details: 'Perc-free options available. Same-day possible in select areas.',
  },
  {
    id: 'ironing',
    icon: '👔',
    title: 'Press & iron',
    description: 'Expert pressing and ironing so your clothes look crisp and ready to wear.',
    details: 'Shirts, blouses, trousers, and more.',
  },
  {
    id: 'bulk',
    icon: '📦',
    title: 'Bulk & subscription',
    description: 'Save with weekly or biweekly plans. Perfect for families and busy households.',
    details: 'Flexible plans. Pause or cancel anytime.',
  },
];

export default function Services() {
  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <h1>Our services</h1>
          <p className="page-hero__lead">
            From everyday wash & fold to dry cleaning and pressing — we’ve got you covered.
          </p>
        </div>
      </section>

      <section className="services-list">
        <div className="container">
          <ul className="services-grid">
            {services.map((s) => (
              <li key={s.id} className="service-card">
                <span className="service-card__icon">{s.icon}</span>
                <h2 className="service-card__title">{s.title}</h2>
                <p className="service-card__desc">{s.description}</p>
                <p className="service-card__details">{s.details}</p>
                <Link to="/booking" className="btn btn--primary service-card__cta">
                  Book this service
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
