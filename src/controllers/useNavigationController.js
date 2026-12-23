import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Controller hook for navigation, scroll state, and mobile menu drawer.
 */
export function useNavigationController() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return {
    mobileOpen,
    toggleMobile: () => setMobileOpen((prev) => !prev),
    closeMobile: () => setMobileOpen(false),
    scrolled,
    pathname,
  };
}
