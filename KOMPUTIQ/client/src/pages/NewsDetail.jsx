/**
 * News Detail Page — /news/:slug
 */
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition  from '../components/ui/PageTransition';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorMessage    from '../components/ui/ErrorMessage';
import Button          from '../components/ui/Button';
import useFetch        from '../hooks/useFetch';
import { fetchNewsBySlug } from '../services/apiServices';

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });

const NewsDetail = () => {
  const { slug } = useParams();
  const { data: article, loading, error, refetch } = useFetch(
    () => fetchNewsBySlug(slug),
    [slug],
  );

  return (
    <PageTransition>
      <div className="pt-28 pb-32 min-h-screen">
        <div className="section-container max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-heading tracking-widest uppercase text-brand-muted mb-10">
            <Link to="/" className="hover:text-brand-cyan transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/news" className="hover:text-brand-cyan transition-colors">News</Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-gray">{slug}</span>
          </nav>

          {loading && <LoadingSkeleton type="detail" />}
          {error   && <ErrorMessage message={error} onRetry={refetch} />}

          {!loading && !error && article && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              aria-labelledby="article-heading"
            >
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-xs font-heading tracking-widest uppercase px-2 py-1 border border-brand-cyan/40 text-brand-cyan">
                  {article.category}
                </span>
                <time className="text-brand-muted text-xs" dateTime={article.date}>{formatDate(article.date)}</time>
                <span className="text-brand-muted text-xs">By {article.author}</span>
              </div>

              {/* Title */}
              <h1
                id="article-heading"
                className="font-heading text-3xl md:text-4xl lg:text-5xl font-black uppercase text-brand-white leading-tight mb-8"
              >
                {article.title}
              </h1>

              {/* Hero image */}
              <div className="relative h-72 md:h-96 overflow-hidden border border-brand-border rounded-sm mb-10">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/50 to-transparent" />
              </div>

              {/* Excerpt */}
              <p className="text-brand-gray text-base md:text-lg leading-relaxed mb-8 italic border-l-2 border-brand-cyan/50 pl-5">
                {article.excerpt}
              </p>

              {/* Content (pre-wrap to preserve paragraph breaks) */}
              <div className="text-brand-gray leading-loose text-sm md:text-base whitespace-pre-wrap space-y-4">
                {article.content}
              </div>

              {/* Footer actions */}
              <div className="mt-14 pt-8 border-t border-brand-border flex flex-wrap items-center justify-between gap-4">
                <Button to="/news" variant="outline" size="sm">← Back to News</Button>
                <Button to="/contact" variant="primary" size="sm">Contact Our Team</Button>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default NewsDetail;
