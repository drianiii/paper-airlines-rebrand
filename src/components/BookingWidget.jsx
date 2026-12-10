import { useNavigate } from 'react-router-dom';
import { destinations, classes } from '../data/flightData';

/**
 * Flight search widget used on the homepage and booking page.
 */
const BookingWidget = ({
  origin,
  setOrigin,
  destination,
  setDestination,
  selectedClass,
  setSelectedClass,
  departureDate,
  setDepartureDate,
  passengers,
  setPassengers,
  submitLabel = 'Search Flights',
  onSearch,
}) => {
  const navigate = useNavigate();
  const isSameRoute = origin !== '' && origin === destination;
  const isReady = origin !== '' && destination !== '' && !isSameRoute;

  const handleSwap = () => {
    const prevOrigin = origin;
    setOrigin(destination);
    setDestination(prevOrigin);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isReady) return;
    if (onSearch) {
      onSearch();
    } else {
      navigate('/booking');
    }
  };

  return (
    <section className="booking-widget" aria-label="Flight Search">
      <div className="booking-widget-header">
        <h2>Book Your Flight</h2>
        <p>Choose your route, cabin class, and travel date</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="booking-field">
          <label htmlFor="origin-select">From</label>
          <select
            id="origin-select"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            required
          >
            <option value="">Select departure city</option>
            {destinations.map((city) => (
              <option key={city.code} value={city.code}>
                {city.name} ({city.code})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="swap-btn"
          onClick={handleSwap}
          title="Swap origin and destination"
          aria-label="Swap origin and destination"
        >
          ⇄
        </button>

        <div className="booking-field">
          <label htmlFor="destination-select">To</label>
          <select
            id="destination-select"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          >
            <option value="">Select arrival city</option>
            {destinations.map((city) => (
              <option key={city.code} value={city.code}>
                {city.name} ({city.code})
              </option>
            ))}
          </select>
        </div>

        <div className="booking-field">
          <label htmlFor="departure-date">Departure</label>
          <input
            id="departure-date"
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            required
          />
        </div>

        <div className="booking-field">
          <label htmlFor="class-select">Cabin Class</label>
          <select
            id="class-select"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="">Economy (Default)</option>
            {classes.map((cabin) => (
              <option key={cabin} value={cabin}>
                {cabin}
              </option>
            ))}
          </select>
        </div>

        <div className="booking-field booking-field-small">
          <label htmlFor="passengers-select">Passengers</label>
          <select
            id="passengers-select"
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'Adult' : 'Adults'}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="booking-submit-btn" disabled={!isReady}>
          {submitLabel}
        </button>
      </form>

      {isSameRoute && (
        <p className="booking-error" role="alert">
          Origin and destination cannot be the same city.
        </p>
      )}
    </section>
  );
};

export default BookingWidget;
