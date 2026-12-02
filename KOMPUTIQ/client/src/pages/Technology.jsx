/**
 * Technology Page
 */
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import SectionHeading from '../components/ui/SectionHeading';
import Hero from '../components/ui/Hero';
import Button from '../components/ui/Button';

const TECH_PILLARS = [
  {
    title: 'KomputIQ Engineering',
    icon: '📡',
    description:
      'From circuit-level electronics to embedded software and complete prototypes, we help turn engineering requirements into working systems.',
    details: ['Embedded firmware development', 'PCB design and electronics integration', 'Microcontroller and sensor interfacing', 'Graphical Software and IoT Dashboards', 'Embedded Linux systems'],
  },
  {
    title: 'KomputIQ Kits',
    icon: '🤖',
    description:
      'Practical electronics and robotics kits designed to help learners, makers and engineers build real projects with documented hardware.',
    details: ['ESP32 development kits', 'Sensors and actuator kits', 'Robotics developer kits', 'Learning bundles', 'Continuous online learning'],
  },
  {
    title: 'KomputIQ Intelligence',
    icon: '🖥️',
    description:
      'Software intelligence for connected devices, industrial systems and robotic platforms, combining data, sensors and edge computing.',
    details: ['Edge AI prototyping', 'Computer vision system', 'Sensor data processing', 'Intelligent monitoring'],
  },
  {
    title: 'KomputIQ Robotics',
    icon: '⚡',
    description:
      'Research and development in robotic mobility, embedded control, intelligent sensing and coordinated robotic systems.',
    details: ['Robotic control system', 'Quadruped research', 'Robot simulation', 'Multi-robot coordinantion'],
  },
];

const Technology = () => (
  <PageTransition>
    <Hero
      headline="TECHNOLOGY THAT THINKS FASTER THAN THE THREAT"
      subtext="From sensor to engagement, every component of AEROSHIELD's technology stack is engineered to outpace the drone threat in speed, accuracy, and adaptability."
      backgroundImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"
      overline="Our Technology"
      primaryCta={{ label: 'View Products', to: '/products' }}
      secondaryCta={{ label: 'Contact Us', to: '/contact' }}
    />

    {/* Architecture overview */}
    <section className="section-pad" aria-labelledby="arch-heading">
      <div className="section-container">
        <SectionHeading
          overline="System Architecture"
          title="Four Pillars of Counter-UAS Excellence"
          subtitle="Every KOMPUTIQ deployment is built on the same four technology pillars, tailored to the specific threat environment and operational constraints of each customer."
          align="center"
        />
        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {TECH_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              className="glass-card p-8 hover-lift group"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-3xl mb-4" aria-hidden="true">{pillar.icon}</div>
              <h3 className="font-heading text-lg font-bold uppercase text-brand-white mb-3 group-hover:text-brand-cyan transition-colors">
                {pillar.title}
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed mb-5">{pillar.description}</p>
              <ul className="space-y-2">
                {pillar.details.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <div className="w-1 h-1 rounded-full bg-brand-cyan mt-2 flex-shrink-0" aria-hidden="true" />
                    <span className="text-brand-white text-xs font-mono">{d}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Standards */}
    <section className="section-pad bg-brand-dark border-y border-brand-border" aria-labelledby="standards-heading">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SectionHeading
            overline="Interoperability"
            title="Built on Open Standards"
            subtitle="KOMPUTIQ systems communicate using NATO and industry-standard protocols, ensuring seamless integration with existing defense infrastructure on day one."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {['STANAG 4586', 'JREAP-C', 'ASTERIX', 'Link 16', 'ATAK', 'NATO STANAG 4193', 'MIL-STD-461F', 'AES-256', 'FIPS 140-2'].map((s) => (
              <div key={s} className="glass-card px-3 py-2 text-center">
                <span className="font-heading text-xs text-brand-cyan tracking-wider uppercase">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 text-center">
      <div className="section-container">
        <h2 className="font-heading text-3xl font-black uppercase text-brand-white mb-6">
          See the Technology in Action
        </h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button to="/products" variant="primary" size="lg">Browse Products</Button>
          <Button to="/contact" variant="outline" size="lg">Request a Demo</Button>
        </div>
      </div>
    </section>
  </PageTransition>
);

export default Technology;
