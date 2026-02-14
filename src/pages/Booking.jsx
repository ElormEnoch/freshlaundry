import { useState } from 'react';
import './Booking.css';

export default function Booking() {
  const [service, setService] = useState('wash-fold');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-page">
        <section className="page-hero">
          <div className="container booking-done">
            <span className="booking-done__icon">✓</span>
            <h1>Request received</h1>
            <p>We’ll confirm your pickup time shortly. You can track the order in your profile.</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <section className="page-hero">
        <div className="container">
          <h1>Book a pickup</h1>
          <p className="page-hero__lead">
            Choose your service and preferred date. We’ll handle the rest.
          </p>
        </div>
      </section>

      <section className="booking-form-section">
        <div className="container container--narrow">
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="service">Service</label>
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
              >
                <option value="wash-fold">Wash & fold</option>
                <option value="dry-clean">Dry cleaning</option>
                <option value="ironing">Press & iron</option>
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Pickup date</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Preferred time</label>
                <select
                  id="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                >
                  <option value="">Select time</option>
                  <option value="09-12">9:00 AM – 12:00 PM</option>
                  <option value="12-15">12:00 PM – 3:00 PM</option>
                  <option value="15-18">3:00 PM – 6:00 PM</option>
                  <option value="18-21">6:00 PM – 9:00 PM</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="address">Pickup address</label>
              <input
                id="address"
                type="text"
                placeholder="Street, city, postal code"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn--primary btn--large booking-form__submit">
              Request pickup
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
