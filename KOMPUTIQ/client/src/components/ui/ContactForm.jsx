/**
 * ContactForm — full contact form with validation and toast feedback.
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Button from '../ui/Button';
import { submitContactForm } from '../../services/apiServices';

const COUNTRIES = [
  'United States', 'United Kingdom', 'France', 'Germany', 'South Korea',
  'Japan', 'Australia', 'Canada', 'Israel', 'UAE', 'Saudi Arabia',
  'India', 'Singapore', 'Poland', 'Sweden', 'Other',
];

const InputField = ({ label, id, error, ...props }) => (
  <div>
    <label htmlFor={id} className="block text-xs font-heading tracking-widest uppercase text-brand-gray mb-1.5">
      {label} {props.required && <span className="text-brand-cyan">*</span>}
    </label>
    <input
      id={id}
      className={`w-full bg-brand-black border ${
        error ? 'border-red-500' : 'border-brand-border'
      } rounded-sm px-4 py-3 text-sm text-brand-white placeholder-brand-muted focus:outline-none focus:border-brand-cyan transition-colors duration-200`}
      {...props}
    />
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
);

const validate = (fields) => {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Full name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.message.trim()) {
    errors.message = 'Message is required.';
  } else if (fields.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
};

const ContactForm = () => {
  const [fields, setFields] = useState({
    name: '', email: '', organisation: '', country: '', message: '',
  });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      await submitContactForm(fields);
      setSubmitted(true);
      toast.success('Message sent! Our team will be in touch shortly.', { duration: 5000 });
      setFields({ name: '', email: '', organisation: '', country: '', message: '' });
    } catch (err) {
      toast.error(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        className="text-center py-16 glass-card p-8"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="w-16 h-16 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-bold uppercase text-brand-white mb-2">Message Received</h3>
        <p className="text-brand-gray text-sm mb-6">
          Thank you for reaching out. A member of our team will contact you within 2 business days.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputField
          label="Full Name" id="name" name="name" type="text"
          value={fields.name} onChange={handleChange}
          error={errors.name} required placeholder="John Smith"
          autoComplete="name"
        />
        <InputField
          label="Email Address" id="email" name="email" type="email"
          value={fields.email} onChange={handleChange}
          error={errors.email} required placeholder="john@organization.gov"
          autoComplete="email"
        />
        <InputField
          label="Organisation" id="organisation" name="organisation" type="text"
          value={fields.organisation} onChange={handleChange}
          error={errors.organisation} placeholder="Ministry of Defense"
          autoComplete="organization"
        />
        <div>
          <label htmlFor="country" className="block text-xs font-heading tracking-widest uppercase text-brand-gray mb-1.5">
            Country
          </label>
          <select
            id="country" name="country"
            value={fields.country} onChange={handleChange}
            className="w-full bg-brand-black border border-brand-border rounded-sm px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-cyan transition-colors duration-200 appearance-none cursor-pointer"
          >
            <option value="">Select country...</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-heading tracking-widest uppercase text-brand-gray mb-1.5">
          Message <span className="text-brand-cyan">*</span>
        </label>
        <textarea
          id="message" name="message" rows={5}
          value={fields.message} onChange={handleChange}
          placeholder="Describe your operational requirements or inquiry..."
          className={`w-full bg-brand-black border ${
            errors.message ? 'border-red-500' : 'border-brand-border'
          } rounded-sm px-4 py-3 text-sm text-brand-white placeholder-brand-muted focus:outline-none focus:border-brand-cyan transition-colors duration-200 resize-none`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      <div className="flex items-center gap-4 pt-2">
        <Button type="submit" variant="primary" size="lg" disabled={loading}>
          {loading ? 'Sending...' : 'Send Message'}
        </Button>
        <p className="text-xs text-brand-muted">
          <span className="text-brand-cyan">*</span> Required fields. We respond within 2 business days.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
