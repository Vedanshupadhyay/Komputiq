/**
 * Custom hook: useScrolled
 * Returns true when the page has been scrolled past a threshold.
 * Used for the sticky navbar background change.
 */
import { useState, useEffect } from 'react';

const useScrolled = (threshold = 60) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
};

export default useScrolled;
