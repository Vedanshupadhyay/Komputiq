/**
 * Card — generic content card used across Solutions, Products, News pages.
 */
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Card = ({
  image,
  imageAlt,
  overline,
  title,
  description,
  to,
  children,
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      className={`group glass-card overflow-hidden hover-lift ${className}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {image && (
        <div className="relative overflow-hidden h-48">
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Cyan gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-brand-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}

      <div className="p-6">
        {overline && (
          <span className="font-heading text-brand-cyan text-xs tracking-widest uppercase mb-2 block">
            {overline}
          </span>
        )}
        {title && (
          <h3 className="font-heading text-lg font-bold uppercase text-brand-white mb-2 leading-snug group-hover:text-brand-cyan transition-colors duration-300">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-brand-gray text-sm leading-relaxed mb-4">{description}</p>
        )}
        {children}
        {to && (
          <Link
            to={to}
            className="inline-flex items-center gap-2 text-brand-cyan text-sm font-heading tracking-wider uppercase hover:gap-3 transition-all duration-300 mt-2"
            aria-label={`Learn more about ${title}`}
          >
            Learn More
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
