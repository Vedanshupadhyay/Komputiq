/**
 * LogoMarquee — infinitely scrolling logo strip.
 * Uses a pure CSS animation via Tailwind's custom marquee keyframe.
 */

// Placeholder "government & military agency" logos using text badges
const logos = [
  { id: 1, name: 'NORTHCOM' },
  { id: 2, name: 'EUROCORPS' },
  { id: 3, name: 'INDOPACAF' },
  { id: 4, name: 'CENTCOM' },
  { id: 5, name: 'NATO ACT' },
  { id: 6, name: 'JASSM' },
  { id: 7, name: 'AFRICOM' },
  { id: 8, name: 'SPACECOM' },
];

const LogoBadge = ({ name }) => (
  <div
    className="flex-shrink-0 h-12 px-8 border border-brand-border bg-brand-surface/60 backdrop-blur-sm rounded-sm flex items-center justify-center hover:border-brand-cyan/40 transition-colors duration-300"
    aria-label={name}
  >
    <span className="font-heading text-brand-gray text-xs tracking-[0.3em] uppercase font-semibold whitespace-nowrap">
      {name}
    </span>
  </div>
);

const LogoMarquee = () => {
  // Duplicate for seamless loop
  const doubled = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-8" aria-label="Trusted by global defense agencies">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-brand-black to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-brand-black to-transparent pointer-events-none" />

      <div
        className="flex gap-4 animate-marquee"
        style={{ width: 'max-content' }}
        role="list"
        aria-label="Partner and client agencies"
      >
        {doubled.map((logo, i) => (
          <div key={`${logo.id}-${i}`} role="listitem">
            <LogoBadge name={logo.name} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoMarquee;
