/**
 * App.jsx — Root component with React Router v6 routes.
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';

// Layout
import Layout from './components/layout/Layout';

// Pages
import Home          from './pages/Home';
import About         from './pages/About';
import Technology    from './pages/Technology';
import Products      from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Industry      from './pages/Industry';
import News          from './pages/News';
import NewsDetail    from './pages/NewsDetail';
import Resources     from './pages/Resources';
import Contact       from './pages/Contact';
import NotFound      from './pages/NotFound';

const App = () => (
  <BrowserRouter>
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: '#151B25',
          color: '#F0F4F8',
          border: '1px solid #1E2733',
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
        },
        success: { iconTheme: { primary: '#00D4FF', secondary: '#0A0D12' } },
        error:   { iconTheme: { primary: '#ef4444', secondary: '#0A0D12' } },
      }}
    />
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index                    element={<Home />} />
          <Route path="about"             element={<About />} />
          <Route path="technology"        element={<Technology />} />          
          <Route path="products"          element={<Products />} />
          <Route path="products/:slug"    element={<ProductDetail />} />
          <Route path="industry"          element={<Industry />} />
          <Route path="news"              element={<News />} />
          <Route path="news/:slug"        element={<NewsDetail />} />
          <Route path="resources"         element={<Resources />} />
          <Route path="contact"           element={<Contact />} />
          <Route path="*"                 element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  </BrowserRouter>
);

export default App;
