/**
 * About Page
 */
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import SectionHeading from '../components/ui/SectionHeading';
import Hero from '../components/ui/Hero';
import Button from '../components/ui/Button';

const LEADERSHIP = [
  {
    name: 'Suryansh Sharma',
    role: 'FOUNDER & AI LEAD',
    bio: 'Suryansh is the visionary behind KomputIQ, driving strategy across AI, Machine Learning, IoT, and Robotics. With a passion for building intelligent systems, he leads the team in creating cutting-edge solutions that span both digital and physical realms.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    name: 'Prabal Choudhary',
    role: 'Creative Director & Content Strategist',
    bio: 'Prabal leads our creative content and design efforts, managing brand messaging and visual storytelling. He ensures our communication remains as innovative as our core technology.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    name: 'Vandana Arya',
    role: 'Lead UI/UX & Graphic Designer',
    bio: 'Vandana architects our user experiences, blending professional aesthetic design with intuitive functionality. She specializes in creating cohesive visual systems that delight users.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  },
  {
    name: 'Vedansh Upadhyay',
    role: 'Lead Full Stack Developer',
    bio: 'Vedansh develops the robust, scalable web applications that power our services. He is an expert in modern web technologies, translating complex requirements into seamless digital experiences.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
   {
    name: 'Poorvi Shrivastava',
    role: 'IoT & ML Specialist',
    bio: 'Poorvi specializes in the convergence of hardware and intelligence, developing smart devices and ML models for the Internet of Things. Her work bridges the digital and physical worlds.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
];

const VALUES = [
  { icon: '🛡️', title: 'Indigenous Innovation', description: 'Developing and manufacturing technology in India with a strong commitment to domestic engineering capabilities.' },
  { icon: '🔬', title: 'Practical Research', description: 'Building reliable physical products through design, testing, iteration, and continuous improvement.' },
  { icon: '🤝', title: 'Practical Research', description: 'Learning through prototypes, experiments, real-world testing, and engineering documentation.' },
  { icon: '⚖️', title: 'Responsible Development', description: 'Developing technologies with attention to safety, reliability, lawful use, and responsible engineering.' },
];

const About = () => (
  <PageTransition>
    {/* Page Hero */}
    <Hero
      headline="PROTECTING WHAT MATTERS MOST"
      subtext="Building indigenous drone technology, flight control systems, aerospace electronics, and next-generation robotics while preparing students and engineering enthusiasts for the future through practical education and hands-on training."
      overline="About KOMPUTIQ"
      primaryCta={{ label: 'Our Technology', to: '/technology' }}
      secondaryCta={{ label: 'Contact Us', to: '/contact' }}
    />

    {/* Mission */}
    <section className="section-pad" aria-labelledby="mission-heading">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SectionHeading
            overline="Our Mission"
            title="A World Without Drone Threats"
            subtitle="To design, develop, and manufacture indigenous drone and robotics technologies in India while making practical engineering education accessible to students and enthusiasts."
          />
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: '2016', label: 'Founded' },
              { value: '50+', label: 'Nations' },
              { value: '350+', label: 'Team Members' },
              { value: '25%', label: 'Revenue to R&D' },
            ].map((s) => (
              <motion.div
                key={s.label}
                className="glass-card p-6 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <div className="font-heading text-3xl font-black text-brand-cyan mb-1">{s.value}</div>
                <div className="font-heading text-xs tracking-widest uppercase text-brand-gray">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-pad bg-brand-dark" aria-labelledby="values-heading">
      <div className="section-container">
        <SectionHeading overline="Core Values" title="What Drives Us" align="center" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              className="glass-card p-6 hover-lift"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="text-3xl mb-4" aria-hidden="true">{v.icon}</div>
              <h3 className="font-heading text-sm font-bold uppercase text-brand-white mb-3 tracking-wider">{v.title}</h3>
              <p className="text-brand-gray text-sm leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Leadership */}
    <section className="section-pad" aria-labelledby="leadership-heading">
      <div className="section-container">
        <SectionHeading overline="Leadership" title="The People Behind KOMPUTIQ" align="center" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-12">
          {LEADERSHIP.map((person, i) => (
            <motion.div
              key={person.name}
              className="text-center group"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden rounded-sm border border-brand-border group-hover:border-brand-cyan/50 transition-colors duration-300">
                <img src={person.image} alt={`${person.name}, ${person.role}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-brand-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="font-heading text-sm font-bold uppercase text-brand-white mb-1">{person.name}</h3>
              <p className="font-heading text-xs text-brand-cyan tracking-wider uppercase mb-3">{person.role}</p>
              <p className="text-brand-gray text-xs leading-relaxed">{person.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-brand-dark border-t border-brand-border">
      <div className="section-container text-center">
        <h2 className="font-heading text-2xl md:text-4xl font-black uppercase text-brand-white mb-6">
          Ready to Secure Your Airspace?
        </h2>
        <Button to="/contact" variant="primary" size="lg">Get in Touch</Button>
      </div>
    </section>
  </PageTransition>
);

export default About;
