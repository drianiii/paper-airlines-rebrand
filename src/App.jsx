import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Contact from './components/contact';
import Privacy from './components/privacy';
import About from './components/about';
import Services from './components/services';
import Booking from './components/booking';
import BookingWidget from './components/BookingWidget';
import ImageSlider from './components/ImageSlider';
import NavBar from './components/NavBar';
import Typewriter from './components/typewriter';
import './App.css';

const getDefaultDepartureDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

const App = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [departureDate, setDepartureDate] = useState(getDefaultDepartureDate);
  const [passengers, setPassengers] = useState(1);

  const sharedBookingProps = {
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
  };

  return (
    
    <Router>
      <NavBar />

      <Routes>
        
        <Route
        
          path="/"
          element={
            
            <div className="container home-container">
              <header className="header">
                <h1>Paper Airlines</h1>
                <p id="welcome-message">
                  <b>Welcome to <Typewriter /></b>
                  <span className="cursor"><b>|</b></span>
                </p>
              </header>

              <ImageSlider />

              <BookingWidget {...sharedBookingProps} />
              
            </div>
          }
        />
        <Route path="/booking" element={<Booking {...sharedBookingProps} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
      </Routes>
          <div className="footer">
      <footer>
        <p id="footer-text">Copyright &copy; MMXXVI Paper Airlines | All rights reserved.</p>
      </footer>
    </div>
    </Router>


  );
};

export default App;
