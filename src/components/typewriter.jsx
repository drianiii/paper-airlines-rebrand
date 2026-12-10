import { useState, useEffect } from 'react';

const words = ["Paper Airlines.", "Your next flight.", "a new journey."];

const Typewriter = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let delay = isDeleting ? 80 : 120;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 2000;
    } else if (isDeleting && charIndex === 0) {
      delay = 400;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  const visibleText = words[wordIndex].substring(0, charIndex);

  return <span className="typewriter">{visibleText}</span>;
};

export default Typewriter;