/**
 * Layout — wraps all pages with Navbar + Footer.
 */
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => (
  <div className="min-h-screen flex flex-col bg-brand-black">
    <Navbar />
    <main className="flex-1" id="main-content">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default Layout;
