/**
 * Button — reusable CTA button with variant support.
 * variants: 'primary' | 'secondary' | 'outline' | 'ghost'
 */
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const variantClasses = {
  primary:
    'bg-brand-cyan text-brand-black font-semibold hover:bg-brand-cyan-dim shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)]',
  secondary:
    'bg-brand-surface border border-brand-border text-brand-white hover:border-brand-cyan/50 hover:bg-brand-muted',
  outline:
    'border border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-black',
  ghost:
    'text-brand-gray hover:text-brand-white hover:bg-brand-surface',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  ...rest
}) => {
  const base =
    'inline-flex items-center gap-2 rounded-sm font-heading tracking-widest uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black disabled:opacity-40 disabled:cursor-not-allowed';
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap:   disabled ? {} : { scale: 0.98 },
    transition: { duration: 0.15 },
  };

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link to={to} className={classes} {...rest}>
          {children}
        </Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.div {...motionProps}>
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
        </a>
      </motion.div>
    );
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  );
};

export default Button;
