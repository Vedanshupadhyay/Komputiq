/**
 * Products List Page
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition  from '../components/ui/PageTransition';
import Hero            from '../components/ui/Hero';
import SectionHeading  from '../components/ui/SectionHeading';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorMessage    from '../components/ui/ErrorMessage';
import useFetch        from '../hooks/useFetch';
import { fetchProducts } from '../services/apiServices';

const CATEGORIES = ['All', 'Radar', 'RF Detection', 'Electro-Optical', 'Effector', 'Command & Control', 'Kinetic Effector'];

const Products = () => {
  const { data, loading, error, refetch } = useFetch(fetchProducts);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = data
    ? (activeCategory === 'All' ? data : data.filter((p) => p.category === activeCategory))
    : [];

  return (
    <PageTransition>
      <Hero
        headline="HARDWARE AND SOFTWARE THAT PROTECT"
        subtext="Six purpose-built products that integrate into a complete, AI-driven counter-UAS kill chain."
        backgroundImage="https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?w=1920&q=80"
        overline="Products"
        primaryCta={{ label: 'Request a Demo', to: '/contact' }}
        secondaryCta={{ label: 'View Solutions', to: '/solutions' }}
      />

      <section className="section-pad" aria-labelledby="products-heading">
        <div className="section-container">
          <SectionHeading
            overline="Product Portfolio"
            title="AEROSHIELD Products"
            subtitle="From long-range radar to AI command software to kinetic interceptor drones."
            align="center"
          />

          {/* Category filter */}
          {!loading && !error && data && (
            <div
              className="flex flex-wrap justify-center gap-2 mt-10 mb-12"
              role="group"
              aria-label="Filter products by category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-4 py-2 text-xs font-heading tracking-widest uppercase border rounded-sm transition-all duration-200 ${
                    activeCategory === cat
                      ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan'
                      : 'border-brand-border text-brand-gray hover:border-brand-cyan/50 hover:text-brand-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading && <LoadingSkeleton count={6} />}
          {error   && <ErrorMessage message={error} onRetry={refetch} />}

          {!loading && !error && data && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  className="glass-card overflow-hidden hover-lift group"
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  layout
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className="text-xs font-heading tracking-widest uppercase px-2 py-1 bg-brand-black/80 border border-brand-border text-brand-cyan">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-black uppercase text-brand-white mb-1 group-hover:text-brand-cyan transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-heading text-xs text-brand-cyan/70 tracking-wider uppercase mb-3">
                      {product.tagline}
                    </p>
                    <p className="text-brand-gray text-sm leading-relaxed mb-5">
                      {product.shortDescription}
                    </p>
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 text-brand-cyan text-xs font-heading tracking-wider uppercase hover:gap-3 transition-all duration-300"
                      aria-label={`View ${product.name} specifications`}
                    >
                      View Specs
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};

export default Products;
