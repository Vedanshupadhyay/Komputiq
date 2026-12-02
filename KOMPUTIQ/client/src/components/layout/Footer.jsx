/**
 * Footer — full-width footer with logo, links, contact info, legal.
 */
import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-brand-border" role="contentinfo">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-brand-border">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 group mb-4" aria-label="AEROSHIELD home">
              <div className="w-7 h-7 relative">
                <div className="absolute inset-0 border-2 border-brand-cyan rotate-45" />
                <div className="absolute inset-1.5 bg-brand-cyan rotate-45" />
              </div>
              <span className="font-heading text-lg font-black tracking-[0.2em] uppercase">
                KOMPUTIQ<span className="text-brand-cyan"></span>
              </span>
            </Link>
            <p className="text-brand-gray text-sm leading-relaxed mb-5">
             Intelligence. Engineered Into Reality. KomputIQ integrates electronics, embedded software, edge AI and robotics into practical systems.
            </p>
            {/* Contact info */}
            <address className="not-italic space-y-2 text-sm text-brand-gray">
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-brand-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <a href="tel:+15555550100" className="hover:text-brand-cyan transition-colors">+91 7723815233</a>
              </p>
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-brand-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <a href="mailto:info@aeroshield.defense" className="hover:text-brand-cyan transition-colors">
                 contact@komputiq.com
                </a>
              </p>
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-brand-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>GWALIOR<br />GWALIOR (MP), INDIA</span>
              </p>
            </address>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-heading text-xs font-semibold tracking-widest uppercase text-brand-white mb-5">Solutions</h3>
            <ul className="space-y-2.5">
              {[
                ['Multi-Layered Defense', '/solutions/multi-layered-defense'],
                ['VIP & Event Protection', '/solutions/vip-event-protection'],
                ['Mobile & Convoy', '/solutions/mobile-convoy-protection'],
                ['Fixed-Site Protection', '/solutions/fixed-site-protection'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-brand-gray hover:text-brand-cyan transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading text-xs font-semibold tracking-widest uppercase text-brand-white mb-5">Products</h3>
            <ul className="space-y-2.5">
              {[
                ['AEGIS-X1 Radar',    '/products/aegis-x1'],
                ['SPECTRE RF-200',    '/products/spectre-rf-200'],
                ['FALCON EO/IR',      '/products/falcon-eo-ir'],
                ['NULLIFIER-J',       '/products/nullifier-jammer'],
                ['IRONNET Command',   '/products/ironnet-command'],
                ['SWIFT Intercept UAV', '/products/swift-intercept-drone'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-brand-gray hover:text-brand-cyan transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading text-xs font-semibold tracking-widest uppercase text-brand-white mb-5">Company</h3>
            <ul className="space-y-2.5">
              {[
                ['About Us',      '/about'],
                ['Technology',    '/technology'],
                ['Industry',      '/industry'],
                ['News & Events', '/news'],
                ['Resources',     '/resources'],
                ['Contact',       '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-brand-gray hover:text-brand-cyan transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-gray text-xs">
            © {year} KOMPUTIQ — DRONES & ROBOTICS. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-brand-gray">
            <Link to="/privacy" className="hover:text-brand-cyan transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-brand-cyan transition-colors">Terms of Use</Link>
            <span className="text-brand-muted">|</span>
            <span className="font-heading tracking-widest uppercase text-brand-muted">Classified Systems Division</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
