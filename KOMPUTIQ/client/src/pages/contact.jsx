import PageTransition from '../components/ui/PageTransition';
import Hero from '../components/ui/Hero';
import SectionHeading from '../components/ui/SectionHeading';

const Contact = () => {
  return (
    <PageTransition>
      <Hero
        headline="CONTACT US"
        subtext="Get in touch with our engineering and support teams for inquiries or custom technical briefs."
        overline="Get In Touch"
      />
      <section className="section-pad">
        <div className="section-container max-w-2xl">
          <SectionHeading
            overline="Inquiry"
            title="Send a Message"
            subtitle="Fill out the form below and we will get back to you shortly."
            align="center"
          />
          <form className="mt-10 glass-card p-8 space-y-5">
            <div>
              <label className="block text-xs font-heading uppercase tracking-wider text-brand-gray mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 bg-transparent border border-brand-border rounded-sm text-brand-white text-sm focus:border-brand-cyan outline-none"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-xs font-heading uppercase tracking-wider text-brand-gray mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-2.5 bg-transparent border border-brand-border rounded-sm text-brand-white text-sm focus:border-brand-cyan outline-none"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-xs font-heading uppercase tracking-wider text-brand-gray mb-2">
                Message
              </label>
              <textarea
                rows={4}
                required
                className="w-full px-4 py-2.5 bg-transparent border border-brand-border rounded-sm text-brand-white text-sm focus:border-brand-cyan outline-none"
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-brand-cyan text-brand-black text-xs font-heading font-bold tracking-widest uppercase rounded-sm hover:bg-brand-cyan-dim transition-colors"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;