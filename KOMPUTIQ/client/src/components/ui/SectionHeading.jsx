/**
 * SectionHeading — consistent section title + subtitle + accent line.
 */
import { motion } from 'framer-motion';

const SectionHeading = ({
  overline,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const alignClass = {
    left:   'text-left',
    center: 'text-center items-center',
    right:  'text-right items-end',
  }[align];

  return (
    <motion.div
      className={`flex flex-col gap-3 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {overline && (
        <span className="font-heading text-brand-cyan text-xs tracking-[0.3em] uppercase">
          {overline}
        </span>
      )}
      <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold uppercase text-brand-white leading-tight">
        {title}
      </h2>
      {/* Accent bar */}
      <div
        className={`h-0.5 w-16 bg-gradient-to-r from-brand-cyan to-brand-cyan/0 mt-1 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
      {subtitle && (
        <p className="text-brand-gray text-base md:text-lg max-w-2xl mt-2 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
