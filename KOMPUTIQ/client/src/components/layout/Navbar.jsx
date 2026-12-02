/**
 * Navbar — sticky, transparent → solid on scroll, with dropdown menus
 * and a language toggle (EN/KO, visual only).
 */
import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useScrolled from '../../hooks/useScrolled';
import logo from "../../assets/komputiq-icon.ico"

// ─── Navigation Data ──────────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    label: 'Company',
    children: [
      { label: 'About Us',  to: '/about' },
      { label: 'Technology', to: '/technology' },
      { label: 'Industry',  to: '/industry' },
    ],
  },
  {
    label: 'Technology',
    to: '/technology',
  },
 
  {
    label: 'Products',
    children: [
      { label: 'All Products',    to: '/products' },
      { label: 'AEGIS-X1 Radar', to: '/products/aegis-x1' },
      { label: 'SPECTRE RF-200', to: '/products/spectre-rf-200' },
      { label: 'IRONNET Command', to: '/products/ironnet-command' },
      { label: 'NULLIFIER-J',    to: '/products/nullifier-jammer' },
      { label: 'SWIFT Intercept UAV', to: '/products/swift-intercept-drone' },
    ],
  },
  {
    label: 'Industry',
    to: '/industry',
  },
  {
    label: 'News',
    to: '/news',
  },
];

// ─── Dropdown ──────────────────────────────────────────────────────────────────
const Dropdown = ({ item, isOpen, onClose }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.97 }}
        transition={{ duration: 0.18 }}
        className="absolute top-full left-0 mt-2 w-56 bg-brand-dark border border-brand-border shadow-2xl z-50 rounded-sm overflow-hidden"
        role="menu"
      >
        {item.children.map((child) => (
          <NavLink
            key={child.to}
            to={child.to}
            onClick={onClose}
            role="menuitem"
            className={({ isActive }) =>
              `block px-4 py-3 text-xs font-heading tracking-widest uppercase transition-colors duration-200 ${
                isActive
                  ? 'text-brand-cyan bg-brand-muted'
                  : 'text-brand-gray hover:text-brand-white hover:bg-brand-surface'
              }`
            }
          >
            {child.label}
          </NavLink>
        ))}
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const scrolled    = useScrolled(60);
  const [openMenu, setOpenMenu]       = useState(null);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [language, setLanguage]       = useState('EN');
  const location = useLocation();
  const navRef   = useRef(null);

  // Close on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleLanguage = () => setLanguage((l) => (l === 'EN' ));

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brand-black/95 backdrop-blur-md border-b border-brand-border shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="section-container flex items-center justify-between h-16 md:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
         type='png'
          aria-label=" KOMPUTIQ — DRONES & ROBOTICS— go to homepage"
        >
          <img 
          src={logo}
          alt='komputiq'
          className='w-10 h-10 object-contain' />
          
          <span className="font-heading text-lg md:text-xl font-black tracking-[0.2em] uppercase text-brand-white group-hover:text-brand-cyan transition-colors duration-300">
            KOMPUTIQ<span className="text-brand-cyan"></span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="relative">
              {item.children ? (
                <button
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  aria-expanded={openMenu === item.label}
                  aria-haspopup="true"
                  className="flex items-center gap-1 px-3 py-2 text-xs font-heading tracking-widest uppercase text-brand-gray hover:text-brand-white transition-colors duration-200"
                >
                  {item.label}
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${openMenu === item.label ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2 text-xs font-heading tracking-widest uppercase transition-colors duration-200 ${
                      isActive ? 'text-brand-cyan' : 'text-brand-gray hover:text-brand-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )}
              {item.children && (
                <Dropdown
                  item={item}
                  isOpen={openMenu === item.label}
                  onClose={() => setOpenMenu(null)}
                />
              )}
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language toggle */}
          

          <Link
            to="/contact"
            className="px-5 py-2.5 bg-brand-cyan text-brand-black text-xs font-heading font-bold tracking-widest uppercase rounded-sm hover:bg-brand-cyan-dim shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:shadow-[0_0_25px_rgba(0,212,255,0.5)] transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-brand-gray hover:text-brand-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-brand-dark border-t border-brand-border"
          >
            <div className="section-container py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <p className="px-3 py-2 text-xs font-heading tracking-widest uppercase text-brand-cyan">
                        {item.label}
                      </p>
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className="block px-6 py-2 text-xs font-heading tracking-widest uppercase text-brand-gray hover:text-brand-white"
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-3 py-2 text-xs font-heading tracking-widest uppercase ${
                          isActive ? 'text-brand-cyan' : 'text-brand-gray hover:text-brand-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-brand-border flex items-center gap-3">
                <button
                  onClick={toggleLanguage}
                  className="text-xs font-heading tracking-widest text-brand-gray border border-brand-border px-3 py-1.5 rounded-sm"
                >
                  {language === 'EN'}
                </button>
                <Link
                  to="/contact"
                  className="flex-1 text-center py-2 bg-brand-cyan text-brand-black text-xs font-heading font-bold tracking-widest uppercase rounded-sm"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
