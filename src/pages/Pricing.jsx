import { Link } from 'react-router-dom';
import './Pricing.css';

const plans = [
  {
    id: 'per-bag',
    name: 'Pay per bag',
    price: '12',
    period: 'per bag',
    desc: 'One standard bag (approx. 12–15 lbs). No commitment.',
    features: ['Wash, dry & fold', 'Free pickup & delivery', 'No subscription'],
    cta: 'Book a bag',
    featured: false,
  },
  {
    id: 'weekly',
    name: 'Weekly plan',
    price: '39',
    period: '/ week',
    desc: 'Up to 3 bags per week. Best for small families or busy professionals.',
    features: ['Up to 3 bags/week', 'Free pickup & delivery', '10% off dry cleaning', 'Priority scheduling'],
    cta: 'Get started',
    featured: true,
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: '69',
    period: '/ week',
    desc: 'Unlimited wash & fold. Ideal for large families or heavy users.',
    features: ['Unlimited wash & fold', 'Free pickup & delivery', '15% off dry cleaning', 'Dedicated account manager'],
    cta: 'Get started',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <div className="pricing-page">
      <section className="page-hero">
        <div className="container">
          <h1>Simple, transparent pricing</h1>
          <p className="page-hero__lead">
            Choose a one-off bag or a plan that fits your household. No hidden fees.
          </p>
        </div>
      </section>

      <section className="pricing-cards">
        <div className="container">
          <ul className="pricing-grid">
            {plans.map((plan) => (
              <li
                key={plan.id}
                className={`pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`}
              >
                {plan.featured && <span className="pricing-card__badge">Popular</span>}
                <h2 className="pricing-card__name">{plan.name}</h2>
                <p className="pricing-card__desc">{plan.desc}</p>
                <div className="pricing-card__price">
                  <span className="pricing-card__amount">${plan.price}</span>
                  <span className="pricing-card__period">{plan.period}</span>
                </div>
                <ul className="pricing-card__features">
                  {plan.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <Link to="/booking" className="btn pricing-card__cta btn--primary">
                  {plan.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
