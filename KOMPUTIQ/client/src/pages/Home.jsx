/**
 * Home Page — the full AEROSHIELD landing page.
 * Sections: Hero → LogoMarquee → Kill Chain → Solutions → Applications → AI Fusion → CTA
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/ui/PageTransition';
import Hero           from '../components/ui/Hero';
import LogoMarquee    from '../components/ui/LogoMarquee';
import SectionHeading from '../components/ui/SectionHeading';
import Card           from '../components/ui/Card';
import Button         from '../components/ui/Button';

// ─── Kill Chain Data ──────────────────────────────────────────────────────────
const KILL_CHAIN = [
  {
    step: '01',
    label: 'KQDR-F450-F722',
    icon: '📡',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?w=800&q=80',
    description:
      'An engineering prototype developed to explore multirotor construction, flight control integration, GPS-assisted functionality, and practical UAV engineering.',
    bullets: [
      'Propulsion system',
      'GPS module',
      'Flight controller',
    ],
  },
  {
    step: '02',
    label: 'Identify',
    icon: '🎯',
    color: 'text-brand-cyan',
    image: 'https://images.unsplash.com/photo-1587920703908-1543d9f2e49a?w=800&q=80',
    description:
      'Once flagged, IRONNET Command\'s AI engine cross-references radar signatures, RF fingerprints, and EO/IR imagery against a library of 3,000+ UAS models to deliver a confident classification in under 500 ms.',
    bullets: [
      '99.1% classification accuracy (independently verified)',
      'RF fingerprinting of 3,000+ commercial & military UAS',
      'Electro-optical/infrared auto-track and evidence capture',
    ],
  },
  {
    step: '03',
    label: 'Neutralize',
    icon: '⚡',
    color: 'text-amber-400',
    image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&q=80',
    description:
      'With positive identification, IRONNET Command presents operators with a one-click engagement workflow, selecting the optimal effector — RF jamming, GPS spoofing, or kinetic intercept — to safely neutralise the threat.',
    bullets: [
      'Selective RF jamming preserving civilian frequencies',
      'SWIFT kinetic interceptor UAV (net-capture / hard-kill)',
      'Human-in-the-loop authorisation for all engagements',
    ],
  },
];

// ─── Solutions Data ───────────────────────────────────────────────────────────
const SOLUTIONS = [
  {
    title: 'Indigenous UAV Systems',
    description: 'Developing drone platforms and UAV technologies for industrial, research, and practical applications.',
    to: '/solutions/multi-layered-defense',
    image: 'https://images.unsplash.com/photo-1532153955177-f59af40d6472?w=600&q=80',
  },
  {
    title: 'Flight Control Electronics',
    description: 'Researching and developing indigenous flight controller hardware, PCB designs, and embedded control systems.',
    to: '/solutions/vip-event-protection',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
  },
  {
    title: 'Robotics & R&D',
    description: 'Exploring robotic platforms, intelligent hardware, embedded systems, and advanced engineering concepts.',
    to: '/solutions/mobile-convoy-protection',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  },
  {
    title: 'Engineering Education',
    description: 'Preparing students and enthusiasts through drone engineering kits, practical projects, workshops, and hands-on learning.',
    to: '/solutions/fixed-site-protection',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80',
  },
];

// ─── Applications Data ────────────────────────────────────────────────────────
const APPLICATIONS = [
  {
    icon: '🛡️',
    title: 'Defense',
    items: [
      'Forward operating base protection',
      'Convoy and vehicle escort',
      'Naval asset security',
      'Special operations support',
      'Airfield perimeter defense',
    ],
  },
  {
    icon: '🏛️',
    title: 'Public Sector',
    items: [
      'Heads of state protection',
      'Summit and diplomatic event security',
      'Border surveillance augmentation',
      'Prison perimeter monitoring',
      'Emergency response coordination',
    ],
  },
  {
    icon: '⚡',
    title: 'Critical Infrastructure',
    items: [
      'Nuclear facility exclusion zones',
      'Power grid and substation protection',
      'Airport and airspace security',
      'Oil & gas refinery protection',
      'Water treatment facility monitoring',
    ],
  },
];

// ─── AI Features ──────────────────────────────────────────────────────────────
const AI_FEATURES = [
  {
    icon: '🔗',
    title: 'Open Architecture',
    description:
      'IRONNET Command integrates with any third-party sensor or C2 system via open standards — STANAG 4586, ASTERIX, REST API — so it enhances what you already have.',
  },
  {
    icon: '📈',
    title: 'Scalability',
    description:
      'From a single-site deployment to a federated national air defence network, AEROSHIELD scales horizontally without architectural changes or retraining.',
  },
  {
    icon: '🤖',
    title: 'Intelligent Automation',
    description:
      'AI-driven threat triage, engagement sequencing, and post-event reporting reduce operator cognitive load and ensure consistent, defensible decision-making.',
  },
];

// ─── Kill Chain Tab ───────────────────────────────────────────────────────────
const KillChainPanel = ({ item }) => (
  <motion.div
    key={item.step}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4 }}
    className="grid md:grid-cols-2 gap-10 items-center"
  >
    <div>
      <span className={`font-heading text-6xl font-black ${item.color} opacity-20`}>{item.step}</span>
      <h3 className={`font-heading text-3xl md:text-4xl font-black uppercase mt-2 mb-4 ${item.color}`}>
        {item.label}
      </h3>
      <p className="text-brand-gray leading-relaxed mb-6">{item.description}</p>
      <ul className="space-y-3">
        {item.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-2 flex-shrink-0" aria-hidden="true" />
            <span className="text-brand-white text-sm leading-relaxed">{b}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="relative h-72 md:h-96 overflow-hidden rounded-sm border border-brand-border">
      <img
        src={item.image}
        alt={`${item.label} phase of the integrated kill chain`}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 to-transparent" />
      <div className="absolute bottom-4 left-4">
        <span className={`font-heading text-xs tracking-widest uppercase px-3 py-1.5 border ${item.color} border-current/50 bg-black/50`}>
          Phase {item.step} — {item.label}
        </span>
      </div>
    </div>
  </motion.div>
);

// ─── Home Component ───────────────────────────────────────────────────────────
const Home = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <PageTransition>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <Hero />

      {/* ── Trusted By ────────────────────────────────────────────── */}
      <section className="py-10 border-y border-brand-border bg-brand-dark/50" aria-label="Trusted partners">
        <div className="section-container">
          <p className="text-center font-heading text-xs tracking-[0.3em] uppercase text-brand-gray mb-6">
            Trusted by military and government agencies worldwide
          </p>
        </div>
        <LogoMarquee />
      </section>

      {/* ── Integrated Kill Chain ─────────────────────────────────── */}
      <section className="section-pad bg-brand-dark relative overflow-hidden" aria-labelledby="kill-chain-heading">
        <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />
        <div className="section-container relative">
          <SectionHeading
            overline="Operational Framework"
            title="Integrated Kill Chain"
            subtitle="A three-phase engagement architecture that transforms raw sensor data into decisive, authorised action."
            align="center"
          />

          {/* Step selector tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-10 mb-12" role="tablist" aria-label="Kill chain phases">
            {KILL_CHAIN.map((item, i) => (
              <button
                key={item.step}
                role="tab"
                aria-selected={activeStep === i}
                aria-controls={`panel-${i}`}
                onClick={() => setActiveStep(i)}
                className={`flex items-center gap-3 px-6 py-3 border rounded-sm font-heading text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeStep === i
                    ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan'
                    : 'border-brand-border text-brand-gray hover:border-brand-cyan/50 hover:text-brand-white'
                }`}
              >
                <span className={activeStep === i ? 'text-base' : 'opacity-50 text-base'}>{item.icon}</span>
                <span>{item.step} — {item.label}</span>
              </button>
            ))}
          </div>

          <div id={`panel-${activeStep}`} role="tabpanel">
            <AnimatePresence mode="wait">
              <KillChainPanel key={activeStep} item={KILL_CHAIN[activeStep]} />
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Solutions ─────────────────────────────────────────────── */}
      <section className="section-pad" aria-labelledby="solutions-heading">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              overline="WHAT WE BUILD"
              title="Defense Solutions"
              subtitle="Purpose-built counter-UAS architectures for every operational scenario."
            />
            <Button to="/solutions" variant="outline" size="sm">View All Solutions</Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOLUTIONS.map((s, i) => (
              <Card
                key={s.title}
                title={s.title}
                description={s.description}
                to={s.to}
                image={s.image}
                imageAlt={s.title}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Applications ──────────────────────────────────────────── */}
      <section className="section-pad bg-brand-dark relative" aria-labelledby="applications-heading">
        <div className="absolute top-0 left-0 right-0 h-px tac-divider" aria-hidden="true" />
        <div className="section-container">
          <SectionHeading
            overline="Sectors Served"
            title="Applications"
            subtitle="AEROSHIELD technology adapts to the unique threat environments and regulatory frameworks of each sector."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {APPLICATIONS.map((app, i) => (
              <motion.div
                key={app.title}
                className="glass-card p-8 hover-lift"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="text-3xl mb-4" aria-hidden="true">{app.icon}</div>
                <h3 className="font-heading text-xl font-bold uppercase text-brand-white mb-5">
                  {app.title}
                </h3>
                <ul className="space-y-3" aria-label={`${app.title} applications`}>
                  {app.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-brand-cyan mt-2 flex-shrink-0" aria-hidden="true" />
                      <span className="text-brand-gray text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px tac-divider" aria-hidden="true" />
      </section>

      {/* ── AI-Driven Sensor Fusion ───────────────────────────────── */}
      <section className="section-pad relative overflow-hidden" aria-labelledby="ai-fusion-heading">
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
        <div className="section-container relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text side */}
            <div>
              <SectionHeading
                overline="Core Technology"
                title="AI-Driven Sensor Fusion"
                subtitle="IRONNET Command fuses data from every sensor in real time, turning raw detections into a clear, actionable operational picture."
              />
              <div className="mt-10 space-y-6">
                {AI_FEATURES.map((f, i) => (
                  <motion.div
                    key={f.title}
                    className="flex gap-5"
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                  >
                    <div className="w-12 h-12 flex-shrink-0 border border-brand-cyan/30 bg-brand-cyan/10 flex items-center justify-center rounded-sm text-xl" aria-hidden="true">
                      {f.icon}
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold uppercase text-brand-white mb-1 tracking-wider">
                        {f.title}
                      </h3>
                      <p className="text-brand-gray text-sm leading-relaxed">{f.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8">
                <Button to="/technology" variant="primary">Explore Our Technology</Button>
              </div>
            </div>
            {/* Visual side */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative h-96 md:h-[500px] border border-brand-border rounded-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                  alt="IRONNET Command AI-driven sensor fusion control interface"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent" />
                {/* Overlay stats */}
                <div className="absolute bottom-0 left-0 right-0 p-6 grid grid-cols-3 gap-4">
                  {[
                    { v: '1,000+', l: 'Tracks' },
                    { v: '<200ms', l: 'Latency' },
                    { v: '99.1%', l: 'Accuracy' },
                  ].map((s) => (
                    <div key={s.l} className="text-center">
                      <div className="font-heading text-brand-cyan text-lg font-black">{s.v}</div>
                      <div className="font-heading text-brand-gray text-xs tracking-widest uppercase">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Cyan corner accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-brand-cyan" aria-hidden="true" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-brand-cyan" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-brand-dark via-brand-surface to-brand-dark border-y border-brand-border relative overflow-hidden" aria-label="Call to action">
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-heading text-brand-cyan text-xs tracking-[0.3em] uppercase mb-4">
              Secure Your Airspace
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-black uppercase text-brand-white mb-6">
              Ready to Deploy the<br />
              <span className="text-brand-cyan">Most Advanced</span> C-UAS System?
            </h2>
            <p className="text-brand-gray max-w-xl mx-auto mb-10 leading-relaxed">
              Speak with our counter-UAS specialists to design a layered defense architecture tailored to your threat environment and operational constraints.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button to="/contact" variant="primary" size="lg">Request a Consultation</Button>
              <Button to="/products" variant="secondary" size="lg">View All Products</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
