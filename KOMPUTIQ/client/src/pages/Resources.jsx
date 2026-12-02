/**
 * Resources Page — downloadable brochures, white papers, reports.
 */
import { motion } from 'framer-motion';
import PageTransition  from '../components/ui/PageTransition';
import Hero            from '../components/ui/Hero';
import SectionHeading  from '../components/ui/SectionHeading';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorMessage    from '../components/ui/ErrorMessage';
import useFetch        from '../hooks/useFetch';
import { fetchResources } from '../services/apiServices';

const TYPE_COLORS = {
  'Brochure':       'text-brand-cyan border-brand-cyan/30',
  'White Paper':    'text-purple-400 border-purple-400/30',
  'Report':         'text-amber-400 border-amber-400/30',
  'Technical Guide':'text-green-400 border-green-400/30',
};

const Resources = () => {
  const { data, loading, error, refetch } = useFetch(fetchResources);

  return (
    <PageTransition>
      <Hero
        headline="RESOURCES & DOWNLOADS"
        subtext="Technical white papers, product brochures, threat landscape reports, and integration guides — all in one place."
        backgroundImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80"
        overline="Knowledge Centre"
        primaryCta={{ label: 'Contact Us', to: '/contact' }}
        secondaryCta={{ label: 'View Products', to: '/products' }}
      />

      <section className="section-pad" aria-labelledby="resources-heading">
        <div className="section-container">
          <SectionHeading
            overline="Downloads"
            title="Technical Resources"
            subtitle="Download datasheets, white papers, integration guides and threat intelligence reports."
            align="center"
          />
          <div className="mt-14">
            {loading && <LoadingSkeleton count={4} />}
            {error   && <ErrorMessage message={error} onRetry={refetch} />}
            {!loading && !error && data && (
              <div className="grid md:grid-cols-2 gap-6">
                {data.map((resource, i) => (
                  <motion.div
                    key={resource.id}
                    className="glass-card overflow-hidden hover-lift"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    <div className="flex gap-5 p-6">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0 w-20 h-20 overflow-hidden border border-brand-border rounded-sm">
                        <img
                          src={resource.thumbnail}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover opacity-70"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <span className={`text-xs font-heading tracking-widest uppercase px-2 py-0.5 border rounded-sm ${TYPE_COLORS[resource.type] || 'text-brand-gray border-brand-border'}`}>
                            {resource.type}
                          </span>
                          <span className="text-brand-muted text-xs flex-shrink-0">
                            {resource.fileFormat} · {resource.fileSize}
                          </span>
                        </div>
                        <h3 className="font-heading text-sm font-bold uppercase text-brand-white mb-2 leading-snug">
                          {resource.title}
                        </h3>
                        <p className="text-brand-gray text-xs leading-relaxed mb-4 line-clamp-2">
                          {resource.description}
                        </p>
                        <a
                          href={resource.downloadUrl}
                          download
                          className="inline-flex items-center gap-2 text-brand-cyan text-xs font-heading tracking-wider uppercase hover:gap-3 transition-all duration-300"
                          aria-label={`Download ${resource.title} (${resource.fileFormat}, ${resource.fileSize})`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                          </svg>
                          Download PDF
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Request custom resources */}
          <div className="mt-14 glass-card p-8 text-center">
            <h2 className="font-heading text-xl font-bold uppercase text-brand-white mb-3">
              Need a Custom Technical Brief?
            </h2>
            <p className="text-brand-gray text-sm mb-6 max-w-lg mx-auto">
              Our applications engineering team can prepare tailored technical documentation for your specific integration or procurement requirements.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-cyan text-brand-black text-xs font-heading font-bold tracking-widest uppercase rounded-sm hover:bg-brand-cyan-dim transition-colors"
            >
              Request Custom Brief
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Resources;
