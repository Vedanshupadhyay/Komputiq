/**
 * Hero — full-screen hero with video/image background, overlay, headline and CTAs.
 */
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import herovideo from "./webdemo.mp4"


const Hero = ({
  headline = 'KOMPUTIQ — DRONES & ROBOTICS',
  subtext   = 'Build a complete, professional, premium, futuristic, responsive, and production-ready website for KomputIQ, an Indian Drones & Robotics R&D and indigenous hardware manufacturing startup.',
  primaryCta   = { label: 'Explore Solutions', to: '/solutions' },
  secondaryCta = { label: 'Contact Us', to: '/contact' },
  overline,
}) => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden clip-hero"
      aria-label="Hero section"
    >
      
      {/* Background image layer */}
       
      <video
      autoPlay
      muted
      loop
      playsInline

        className="absolute inset-0 w-full h-full object-cover">
        <source src={herovideo}  type="video/mp4" /> </video> 

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/80 via-brand-black/60 to-brand-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black/60 via-transparent to-brand-black/30" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />

      {/* Animated cyan accent lines */}
      <motion.div
        className="absolute left-0 top-1/3 h-px w-1/4 bg-gradient-to-r from-transparent to-brand-cyan/60"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        style={{ transformOrigin: 'left' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute right-0 bottom-1/3 h-px w-1/4 bg-gradient-to-l from-transparent to-brand-cyan/60"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
        style={{ transformOrigin: 'right' }}
        aria-hidden="true"
      />

      {/* Radar circle decoration */}
      <motion.div
        className="absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 opacity-10 pointer-events-none"
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2 }}
        aria-hidden="true"
      >
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-brand-cyan"
            style={{ inset: `${i * 15}%` }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
          />
        ))}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-brand-cyan to-transparent" />
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 section-container text-left pt-24 pb-32">
        {overline && (
          <motion.p
            className="font-heading text-brand-cyan text-xs tracking-[0.4em] uppercase mb-6"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {overline}
          </motion.p>
        )}

        <motion.h1
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-none tracking-tight text-brand-white max-w-5xl"
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        >
          {headline.split(', ').map((part, i) => (
            <span key={i} className="block">
              {i === 1 ? (
                <span className="text-brand-cyan text-glow">{part}</span>
              ) : (
                part
              )}
              {i === 0 && ','}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-6 text-brand-gray text-base md:text-lg max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {subtext}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Button to={primaryCta.to} variant="primary" size="lg">
            {primaryCta.label}
          </Button>
          <Button to={secondaryCta.to} variant="outline" size="lg">
            {secondaryCta.label}
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-16 flex flex-wrap gap-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {[
            { value: '50+', label: 'Nations Protected' },
            { value: '99.1%', label: 'Detection Accuracy' },
            { value: '<200ms', label: 'Response Time' },
            { value: '24/7', label: 'Autonomous Operation' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-heading text-2xl md:text-3xl font-black text-brand-cyan stat-number">
                {stat.value}
              </span>
              <span className="font-heading text-xs tracking-widest uppercase text-brand-gray mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <motion.div
          className="w-5 h-8 border border-brand-gray/50 rounded-full flex justify-center pt-1.5"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 bg-brand-cyan rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
