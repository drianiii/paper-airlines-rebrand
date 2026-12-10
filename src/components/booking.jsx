import { useState } from 'react';
import BookingWidget from './BookingWidget';
import { generateFlights, getDestinationLabel } from '../data/flightData';
import toast, { Toaster } from 'react-hot-toast';

const QUICK_ROUTES = [
  { origin: 'PRN', destination: 'FRA', label: 'Pristina → Frankfurt' },
  { origin: 'TIA', destination: 'MUC', label: 'Tirana → Munich' },
  { origin: 'NYC', destination: 'LAX', label: 'New York → Los Angeles' },
  { origin: 'BER', destination: 'SFO', label: 'Berlin → San Francisco' },
];

const TAX_PER_PASSENGER = 28;

const Booking = ({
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
}) => {
  const [selectedFlightId, setSelectedFlightId] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [seatPreference, setSeatPreference] = useState('Window');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const activeCabin = selectedClass || 'Economy';
  const flights = generateFlights(origin, destination, activeCabin);
  const selectedFlight = flights.find((flight) => flight.id === selectedFlightId) || null;

  const handleSearchUpdate = () => {
    setConfirmedBooking(null);
    setSelectedFlightId('');
  };

  const handleQuickRoute = (route) => {
    setOrigin(route.origin);
    setDestination(route.destination);
    setSelectedFlightId('');
    setConfirmedBooking(null);
  };

  const handleConfirmBooking = (event) => {
    event.preventDefault();
    if (!selectedFlight || !fullName.trim() || !email.trim()) return;

    const baseTotal = selectedFlight.price * passengers;
    const taxesTotal = TAX_PER_PASSENGER * passengers;

    setConfirmedBooking({
      reference: `PA-${selectedFlight.origin}${selectedFlight.flightNumber.replace(/\D/g, '')}`,
      flight: selectedFlight,
      passengerName: fullName.trim(),
      email: email.trim(),
      seatPreference,
      passengers,
      departureDate,
      total: baseTotal + taxesTotal,
    });
    toast.success('Flight Booked successfully!', {
      icon: (
        <span
          aria-hidden="true"
          style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: '#16a34a',
            color: '#ffffff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          ✓
        </span>
      ),
    });
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setSelectedFlightId('');
    setFullName('');
    setEmail('');
  };

  return (
    <main className="booking-page">
      <Toaster
        position="top-center"
        toastOptions={{
          success: {
            style: {
              background: '#ffffff',
              color: '#071b2b',
              border: '1px solid #d5e1e5',
              boxShadow: '0 8px 24px rgba(7, 27, 43, 0.2)',
            },
            iconTheme: {
              primary: '#16a34a',
              secondary: '#ffffff',
            },
          },
        }}
      />
      <div className="booking-page-intro">
        <h1>Book a Flight</h1>
        <p id="booking-intro-text"  >Search available Paper Airlines routes and reserve your seat in seconds.</p>
      </div>

      <BookingWidget
        origin={origin}
        setOrigin={(val) => {
          setOrigin(val);
          setSelectedFlightId('');
          setConfirmedBooking(null);
        }}
        destination={destination}
        setDestination={(val) => {
          setDestination(val);
          setSelectedFlightId('');
          setConfirmedBooking(null);
        }}
        selectedClass={selectedClass}
        setSelectedClass={(val) => {
          setSelectedClass(val);
          setSelectedFlightId('');
          setConfirmedBooking(null);
        }}
        departureDate={departureDate}
        setDepartureDate={setDepartureDate}
        passengers={passengers}
        setPassengers={setPassengers}
        submitLabel="Update Flights"
        onSearch={handleSearchUpdate}
      />

      {confirmedBooking ? (
        <section className="booking-confirmation" aria-live="polite">
          <div className="confirmation-badge">Booking Confirmed</div>
          <h2>
            {getDestinationLabel(confirmedBooking.flight.origin)} →{' '}
            {getDestinationLabel(confirmedBooking.flight.destination)}
          </h2>
          <p className="confirmation-ref">
            Reference Code: <strong>{confirmedBooking.reference}</strong>
          </p>

          <div className="confirmation-grid">
            <div>
              <span>Passenger</span>
              <strong>{confirmedBooking.passengerName}</strong>
            </div>
            <div>
              <span>Flight</span>
              <strong>{confirmedBooking.flight.flightNumber}</strong>
            </div>
            <div>
              <span>Departure Date</span>
              <strong>{confirmedBooking.departureDate}</strong>
            </div>
            <div>
              <span>Time</span>
              <strong>
                {confirmedBooking.flight.depart} – {confirmedBooking.flight.arrive}
              </strong>
            </div>
            <div>
              <span>Cabin &amp; Seat</span>
              <strong>
                {confirmedBooking.flight.cabin} ({confirmedBooking.seatPreference})
              </strong>
            </div>
            <div>
              <span>Total Paid</span>
              <strong>
                ${confirmedBooking.total} ({confirmedBooking.passengers}{' '}
                {confirmedBooking.passengers === 1 ? 'adult' : 'adults'})
              </strong>
            </div>
          </div>

          <button type="button" className="booking-submit-btn" onClick={handleResetBooking}>
            Book Another Flight
          </button>
        </section>
      ) : flights.length === 0 ? (
        <section className="booking-empty-state">
          <h3>Select a departure and arrival city to view flights</h3>
          <p>Or try one of our popular routes:</p>
          <div className="quick-routes">
            {QUICK_ROUTES.map((route) => (
              <button
                key={`${route.origin}-${route.destination}`}
                type="button"
                className="quick-route-btn"
                onClick={() => handleQuickRoute(route)}
              >
                {route.label}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="booking-results-layout">
          <div className="flight-list">
            <h3>
              Available Flights: {getDestinationLabel(origin)} → {getDestinationLabel(destination)}
            </h3>
            {flights.map((flight) => {
              const isSelected = flight.id === selectedFlightId;
              return (
                <article
                  key={flight.id}
                  className={`flight-card ${isSelected ? 'selected' : ''}`}
                >
                  <div className="flight-card-main">
                    <div className="flight-route-times">
                      <strong>
                        {flight.depart} ({flight.origin})
                      </strong>
                      <span className="flight-line">
                        {flight.duration} · {flight.stops}
                      </span>
                      <strong>
                        {flight.arrive} ({flight.destination})
                      </strong>
                    </div>
                    <p className="flight-meta">
                      {flight.flightNumber} · {flight.cabin}
                    </p>
                  </div>

                  <div className="flight-card-action">
                    <span className="flight-price">${flight.price}</span>
                    <span className="flight-per-person">per passenger</span>
                    <button
                      type="button"
                      className={`select-flight-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => setSelectedFlightId(flight.id)}
                    >
                      {isSelected ? 'Selected' : 'Select Flight'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="booking-checkout">
            <h3>Trip Summary &amp; Passenger Details</h3>
            {selectedFlight ? (
              <form className="checkout-form" onSubmit={handleConfirmBooking}>
                <div className="summary-row">
                  <span>Route</span>
                  <strong>
                    {selectedFlight.origin} → {selectedFlight.destination}
                  </strong>
                </div>
                <div className="summary-row">
                  <span>Flight</span>
                  <strong>
                    {selectedFlight.flightNumber} ({selectedFlight.depart})
                  </strong>
                </div>
                <div className="summary-row">
                  <span>Cabin</span>
                  <strong>{selectedFlight.cabin}</strong>
                </div>
                <div className="summary-row">
                  <span>
                    Base Fare ({passengers} × ${selectedFlight.price})
                  </span>
                  <strong>${selectedFlight.price * passengers}</strong>
                </div>
                <div className="summary-row">
                  <span>Taxes &amp; Fees</span>
                  <strong>${TAX_PER_PASSENGER * passengers}</strong>
                </div>
                <div className="summary-row summary-total">
                  <span>Total</span>
                  <strong>${(selectedFlight.price + TAX_PER_PASSENGER) * passengers}</strong>
                </div>

                <div className="booking-field">
                  <label htmlFor="passenger-name">Full Name</label>
                  <input
                    id="passenger-name"
                    type="text"
                    placeholder="e.g. Drian Baralija"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="passenger-email">Email Address</label>
                  <input
                    id="passenger-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="seat-preference">Seat Preference</label>
                  <select
                    id="seat-preference"
                    value={seatPreference}
                    onChange={(e) => setSeatPreference(e.target.value)}
                  >
                    <option value="Window">Window</option>
                    <option value="Aisle">Aisle</option>
                    <option value="Standard">No Preference</option>
                  </select>
                </div>

                <button type="submit" className="booking-submit-btn">
                  Confirm Booking
                </button>
              </form>
            ) : (
              <p className="checkout-placeholder">
                Select one of the flights on the left to continue with passenger details.
              </p>
            )}
          </aside>
        </section>
      )}
    </main>
  );
};

export default Booking;
