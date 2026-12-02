/**
 * Industry Page
 */
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import Hero from '../components/ui/Hero';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

const SECTORS = [
  {
    icon: '🛡️',
    title: 'Defense & Military',
    image: 'https://images.unsplash.com/photo-1569396116180-210c182bedb8?w=800&q=80',
    description: 'From FOBs to aircraft carrier deck security, AEROSHIELD is qualified and deployed with armed forces across five continents.',
    challenges: ['Coordinated multi-drone swarm attacks', 'Commercially available weaponised UAS', 'Electronic countermeasures against sensors', 'Integration with legacy C2 infrastructure'],
    ourAnswer: 'AEROSHIELD\'s multi-layered kill chain withstands ECM environments and integrates via STANAG 4586 and Link 16 into existing military networks.',
  },
  {
    icon: '🏛️',
    title: 'Government & Law Enforcement',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    description: 'Protecting heads of state, diplomatic summits, national events, and law enforcement operations from drone surveillance and attack.',
    challenges: ['Drone surveillance of VIP movements', 'Drug and contraband delivery by UAS', 'Disruption of public events', 'Jurisdictional complexity for effector use'],
    ourAnswer: 'VIP & Event Protection provides rapid-deploy, legally compliant counter-UAS with selective jamming that preserves civilian communications.',
  },
  {
    icon: '⚡',
    title: 'Critical Infrastructure',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80',
    description: 'Airports, nuclear sites, power grids, and water treatment facilities face persistent UAS threat from espionage, sabotage, and direct attack.',
    challenges: ['24/7 perimeter monitoring requirements', 'Regulatory constraints on effector use', 'Integration with existing security systems', 'Insider threat and pilot geolocation'],
    ourAnswer: 'Fixed-Site Protection with IRONNET Command provides autonomous 24/7 monitoring, full audit trails, and seamless PSIM/VMS integration.',
  },
  {
    icon: '🏟️',
    title: 'Major Events & Venues',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    description: 'Sporting events, concerts, and festivals attract drone threats ranging from media intrusion to deliberate attack on dense crowds.',
    challenges: ['Temporary deployment requirements', 'Dense RF environment from crowds', 'Spectrum coordination with broadcasters', 'Rapid demobilisation after event'],
    ourAnswer: 'AEROSHIELD\'s transportable kits deploy in under 60 minutes and operate in dense RF environments with pre-cleared spectrum coordination tools.',
  },
];

const Industry = () => (
  <PageTransition>
    <Hero
      headline="PROTECTING EVERY SECTOR FROM THE DRONE THREAT"
      subtext="From armed forces to airports to public events, AEROSHIELD tailors its counter-UAS capabilities to the unique threat environment and operational constraints of each industry."
      backgroundImage="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1920&q=80"
      overline="Industry"
      primaryCta={{ label: 'Discuss Your Sector', to: '/contact' }}
      secondaryCta={{ label: 'View Solutions', to: '/solutions' }}
    />

    <section className="section-pad" aria-labelledby="sectors-heading">
      <div className="section-container space-y-20">
        {SECTORS.map((sector, i) => (
          <motion.div
            key={sector.title}
            className={`grid lg:grid-cols-2 gap-14 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            {/* Image */}
            <div className={`relative h-72 md:h-96 overflow-hidden border border-brand-border rounded-sm ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
              <img src={sector.image} alt={sector.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 text-3xl" aria-hidden="true">{sector.icon}</div>
            </div>

            {/* Content */}
            <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
              <h2 className="font-heading text-2xl md:text-3xl font-black uppercase text-brand-white mb-4">{sector.title}</h2>
              <p className="text-brand-gray leading-relaxed mb-6">{sector.description}</p>
              <div className="mb-6">
                <h3 className="font-heading text-xs tracking-widest uppercase text-brand-gray mb-3">Key Challenges</h3>
                <ul className="space-y-2">
                  {sector.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-red-400 mt-2 flex-shrink-0" aria-hidden="true" />
                      <span className="text-brand-white text-sm">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-card p-5 border-l-2 border-brand-cyan mb-6">
                <h3 className="font-heading text-xs tracking-widest uppercase text-brand-cyan mb-2">AEROSHIELD Answer</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{sector.ourAnswer}</p>
              </div>
              <Button to="/contact" variant="outline" size="sm">Discuss This Sector</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  </PageTransition>
);

export default Industry;
