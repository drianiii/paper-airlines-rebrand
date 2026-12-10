import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import slideDestinations from '../assets/slide-destinations.jpg';
import slideCabin from '../assets/slide-cabin.jpg';
import slideServices from '../assets/slide-services.jpg';

const SLIDES = [
  {
    id: 'destinations',
    image: slideDestinations,
    alt: 'Paper Airlines jet soaring above sunlit clouds over a coastal skyline',
    badge: '24 Global Destinations',
    title: 'Fly Across the World With Ease',
    description:
      'Direct connections from New York, Los Angeles, Frankfurt, and Munich to Tirana and Pristina.',
    primaryLink: { to: '/booking', label: 'Book a Flight' },
    secondaryLink: { to: '/about', label: 'About Us' },
  },
  {
    id: 'cabin',
    image: slideCabin,
    alt: 'Paper Airlines Allegriss Business and First class cabin interior',
    badge: 'Allegriss Cabins',
    title: 'Comfort Designed for Every Mile',
    description:
      'Choose Economy, Premium Economy, Business, First, or our signature Allegriss suites.',
    primaryLink: { to: '/booking', label: 'Explore Cabins' },
    secondaryLink: { to: '/services', label: 'Our Services' },
  },
  {
    id: 'services',
    image: slideServices,
    alt: 'Serene modern airport lounge overlooking an aircraft at sunrise',
    badge: 'Lounge & Care',
    title: 'Seamless Boarding From Curb to Gate',
    description:
      'Relax in quiet airport lounges with priority boarding and dedicated 24/7 passenger support.',
    primaryLink: { to: '/services', label: 'View Services' },
    secondaryLink: { to: '/contact', label: 'Contact Us' },
  },
];

const AUTO_SLIDE_MS = 5000;

/**
 * Auto-sliding homepage hero carousel with changing copy and route links.
 */
const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const activeSlide = SLIDES[currentIndex];

  return (
    <section
      className="image-slider"
      aria-label="Featured Paper Airlines highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="slider-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {SLIDES.map((slide) => (
          <div className="slider-slide" key={slide.id}>
            <img src={slide.image} alt={slide.alt} className="slider-image" />
            <div className="slider-scrim" />
          </div>
        ))}
      </div>

      <div className="slider-content" key={activeSlide.id}>
        <span className="slider-badge">{activeSlide.badge}</span>
        <h2>{activeSlide.title}</h2>
        <p>{activeSlide.description}</p>
        <div className="slider-links">
          <Link to={activeSlide.primaryLink.to} className="slider-btn-primary">
            {activeSlide.primaryLink.label} →
          </Link>
          <Link to={activeSlide.secondaryLink.to} className="slider-btn-secondary">
            {activeSlide.secondaryLink.label}
          </Link>
        </div>
      </div>

      <button
        type="button"
        className="slider-arrow slider-arrow-prev"
        onClick={goToPrevious}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="slider-arrow slider-arrow-next"
        onClick={goToNext}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="slider-dots" role="tablist" aria-label="Slide controls">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`Show slide ${index + 1}: ${slide.title}`}
            className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default ImageSlider;
