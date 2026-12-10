import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <main className="contact-container">
      <h2>Contact Us</h2>
      <form action="https://formspree.io/f/mrpkgreq" method="POST" id="contact-form">
        <div className="input-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name (Please use your full name)"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">E-Mail:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your@email.com"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="subject">Reason for inquiry:</label>
          <select id="subject" name="subject">
            <option value="General Inquiry">General Inquiry</option>
            <option value="Booking Issue">Booking Issue</option>
            <option value="Feedback">Feedback</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="message">Your Message:</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="How can we help you?"
            required
          />
        </div>

        <div className="privacy-group">
          <input type="checkbox" id="privacy" name="privacy-check" required />
          <label htmlFor="privacy">
            I have read and agree to the{' '}
            <Link
              to="/privacy"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'underline', color: '#EEEEEE' }}
            >
              Privacy Policy and Terms of Use
            </Link>
          </label>
        </div>

        <button type="submit" id="submit-btn">
          Send Message
        </button>
      </form>

      <div className="alternative-contact">
        <p>
          <i>or</i>
        </p>
        <p>
          Contact us via email at paper-airlines@icloud.com
        </p>
      </div>
    </main>
  );
};

export default Contact;
