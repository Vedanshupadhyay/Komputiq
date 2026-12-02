/**
 * Product Detail Page — /products/:slug
 * Includes image gallery and specs table.
 */
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition  from '../components/ui/PageTransition';
import SpecsTable      from '../components/ui/SpecsTable';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorMessage    from '../components/ui/ErrorMessage';
import Button          from '../components/ui/Button';
import useFetch        from '../hooks/useFetch';
import { fetchProductBySlug } from '../services/apiServices';

const ProductDetail = () => {
  const { slug } = useParams();
  const { data: product, loading, error, refetch } = useFetch(
    () => fetchProductBySlug(slug),
    [slug],
  );
  const [activeImg, setActiveImg] = useState(0);

  return (
    <PageTransition>
      <div className="pt-24 pb-32 min-h-screen">
        <div className="section-container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-heading tracking-widest uppercase text-brand-muted mb-10">
            <Link to="/" className="hover:text-brand-cyan transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-brand-cyan transition-colors">Products</Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-gray">{slug}</span>
          </nav>

          {loading && <LoadingSkeleton type="detail" />}
          {error   && <ErrorMessage message={error} onRetry={refetch} />}

          {!loading && !error && product && (
            <>
              {/* Top section: image gallery + info */}
              <div className="grid lg:grid-cols-2 gap-14 items-start mb-16">
                {/* Gallery */}
                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Main image */}
                  <div className="relative h-72 md:h-96 overflow-hidden border border-brand-border rounded-sm">
                    <img
                      src={product.gallery?.[activeImg] || product.image}
                      alt={`${product.name} — view ${activeImg + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-heading tracking-widest uppercase px-2 py-1 bg-brand-black/80 border border-brand-cyan/30 text-brand-cyan">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  {/* Thumbnails */}
                  {product.gallery?.length > 1 && (
                    <div className="flex gap-3 overflow-x-auto pb-1" role="list" aria-label="Product images">
                      {product.gallery.map((img, i) => (
                        <button
                          key={i}
                          role="listitem"
                          onClick={() => setActiveImg(i)}
                          aria-label={`View image ${i + 1}`}
                          aria-pressed={activeImg === i}
                          className={`flex-shrink-0 w-20 h-16 overflow-hidden border rounded-sm transition-all duration-200 ${
                            activeImg === i ? 'border-brand-cyan' : 'border-brand-border opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>

                {/* Product info */}
                <motion.div
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                >
                  <h1 className="font-heading text-4xl md:text-5xl font-black uppercase text-brand-white mb-2">
                    {product.name}
                  </h1>
                  <p className="font-heading text-brand-cyan text-sm tracking-widest uppercase mb-6">
                    {product.tagline}
                  </p>
                  <div className="h-px tac-divider mb-6" />
                  <p className="text-brand-gray leading-relaxed text-sm mb-8">
                    {product.description}
                  </p>

                  {/* Features */}
                  {product.features?.length > 0 && (
                    <>
                      <h2 className="font-heading text-xs tracking-widest uppercase text-brand-gray mb-4">
                        Key Features
                      </h2>
                      <ul className="space-y-2 mb-8">
                        {product.features.map((f) => (
                          <li key={f} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" aria-hidden="true" />
                            <span className="text-brand-white text-sm">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className="flex gap-4 flex-wrap">
                    <Button to="/contact" variant="primary">Request Pricing</Button>
                    <Button to="/products" variant="outline">All Products</Button>
                  </div>
                </motion.div>
              </div>

              {/* Specs table */}
              {product.specs?.length > 0 && (
                <motion.section
                  aria-labelledby="specs-heading"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2
                    id="specs-heading"
                    className="font-heading text-xl font-bold uppercase text-brand-white mb-6"
                  >
                    Technical Specifications
                  </h2>
                  <SpecsTable specs={product.specs} />
                </motion.section>
              )}
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default ProductDetail;
