
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Home, Users, BookOpen, Briefcase, Star, HelpCircle, AlertCircle, Mail,
  ChevronRight, ArrowRight, Github, Twitter, Linkedin, ExternalLink, Search, CheckCircle
} from 'lucide-react';

// Pages
import HomePage from './pages/HomePage';
import SigPage from './pages/SigPage';
import CoursesPage from './pages/CoursesPage';
import ServicesPage from './pages/ServicesPage';
import ReviewsPage from './pages/ReviewsPage';
import FaqPage from './pages/FaqPage';
import PrankPage from './pages/PrankPage';
import ContactPage from './pages/ContactPage';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'SIG Reality', path: '/sig', icon: <Users size={18} /> },
    { name: 'Courses', path: '/courses', icon: <BookOpen size={18} /> },
    { name: 'Services', path: '/services', icon: <Briefcase size={18} /> },
    { name: 'Reviews', path: '/reviews', icon: <Star size={18} /> },
    { name: 'FAQ', path: '/faq', icon: <HelpCircle size={18} /> },
    { name: 'Prank', path: '/prank', icon: <AlertCircle size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Reality Spectra</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === link.path 
                  ? 'text-indigo-600 bg-indigo-50' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium ${
                  location.pathname === link.path 
                  ? 'text-indigo-600 bg-indigo-50' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Reality Spectra</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              Empowering the next generation of AR/VR creators through hands-on workshops, 
              academic rigor inspired by VIT Pune, and professional digital services.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4 uppercase text-xs tracking-widest">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/sig" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">SIG Reality</Link></li>
              <li><Link to="/courses" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Training Programs</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Commercial Services</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Contact Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4 uppercase text-xs tracking-widest">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-indigo-600 hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-indigo-600 hover:text-white transition-all"><Linkedin size={20} /></a>
              <a href="#" className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-indigo-600 hover:text-white transition-all"><Github size={20} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-slate-400">
          <p>© 2025 Reality Spectra Ecosystem. Built for Pune's tech visionaries.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sig" element={<SigPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/prank" element={<PrankPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
