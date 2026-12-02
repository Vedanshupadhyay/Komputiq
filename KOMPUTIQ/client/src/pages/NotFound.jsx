import { Link } from 'react-router-dom';
import PageTransition from '../components/ui/PageTransition';

const NotFound = () => {
  return (
    <PageTransition>
      <section className="section-pad min-h-[70vh] flex items-center justify-center text-center">
        <div className="section-container max-w-lg">
          <span className="text-brand-cyan text-xs font-heading tracking-widest uppercase">
            Error 404
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase text-brand-white mt-2 mb-4">
            Page Not Found
          </h1>
          <p className="text-brand-gray text-sm mb-8">
            The page or resource you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-cyan text-brand-black text-xs font-heading font-bold tracking-widest uppercase rounded-sm hover:bg-brand-cyan-dim transition-colors"
          >
            Return Home
          </Link>
        </div>
      </section>
    </PageTransition>
  );
};

export default NotFound;