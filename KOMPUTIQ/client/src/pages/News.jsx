/**
 * News & Events List Page
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition  from '../components/ui/PageTransition';
import Hero            from '../components/ui/Hero';
import SectionHeading  from '../components/ui/SectionHeading';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorMessage    from '../components/ui/ErrorMessage';
import useFetch        from '../hooks/useFetch';
import { fetchNews }   from '../services/apiServices';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });

const News = () => {
  const { data, loading, error, refetch } = useFetch(fetchNews);

  return (
    <PageTransition>
      <Hero
        headline="NEWS & EVENTS"
        subtext="The latest from AEROSHIELD — product announcements, industry events, partnerships, and technology insights."
        backgroundImage="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80"
        overline="Media Centre"
        primaryCta={{ label: 'Contact Press Team', to: '/contact' }}
        secondaryCta={{ label: 'Resources', to: '/resources' }}
      />

      <section className="section-pad" aria-labelledby="news-list-heading">
        <div className="section-container">
          <SectionHeading
            overline="Latest Updates"
            title="News & Events"
            align="center"
          />
          <div className="mt-14">
            {loading && <LoadingSkeleton count={5} />}
            {error   && <ErrorMessage message={error} onRetry={refetch} />}
            {!loading && !error && data && (
              <div className="space-y-6">
                {/* Featured article */}
                {data[0] && (
                  <motion.article
                    className="glass-card overflow-hidden hover-lift"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    aria-labelledby={`article-${data[0].id}-heading`}
                  >
                    <div className="grid md:grid-cols-2">
                      <div className="relative h-64 md:h-auto overflow-hidden">
                        <img
                          src={data[0].image}
                          alt={data[0].title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-black/30 md:bg-gradient-to-l" />
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-xs font-heading tracking-widest uppercase px-2 py-1 border border-brand-cyan/40 text-brand-cyan">
                            {data[0].category}
                          </span>
                          <time className="text-brand-muted text-xs" dateTime={data[0].date}>
                            {formatDate(data[0].date)}
                          </time>
                        </div>
                        <h2 id={`article-${data[0].id}-heading`} className="font-heading text-xl md:text-2xl font-bold uppercase text-brand-white mb-3 leading-tight">
                          {data[0].title}
                        </h2>
                        <p className="text-brand-gray text-sm leading-relaxed mb-5">{data[0].excerpt}</p>
                        <Link
                          to={`/news/${data[0].slug}`}
                          className="inline-flex items-center gap-2 text-brand-cyan text-xs font-heading tracking-wider uppercase hover:gap-3 transition-all duration-300"
                        >
                          Read Full Story
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                )}

                {/* Remaining articles */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.slice(1).map((article, i) => (
                    <motion.article
                      key={article.id}
                      className="glass-card overflow-hidden hover-lift"
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      aria-labelledby={`article-${article.id}-heading`}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img src={article.image} alt={article.title} className="w-full h-full object-cover" loading="lazy" />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 to-transparent" />
                        <div className="absolute top-3 left-3">
                          <span className="text-xs font-heading tracking-widest uppercase px-2 py-1 bg-brand-black/80 border border-brand-cyan/30 text-brand-cyan">
                            {article.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <time className="text-brand-muted text-xs mb-2 block" dateTime={article.date}>{formatDate(article.date)}</time>
                        <h2 id={`article-${article.id}-heading`} className="font-heading text-sm font-bold uppercase text-brand-white mb-2 leading-snug line-clamp-2">
                          {article.title}
                        </h2>
                        <p className="text-brand-gray text-xs leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
                        <Link
                          to={`/news/${article.slug}`}
                          className="text-brand-cyan text-xs font-heading tracking-wider uppercase hover:underline"
                        >
                          Read More →
                        </Link>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default News;
