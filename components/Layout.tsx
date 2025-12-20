import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Phone, Mail, MessageCircle, LogOut, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { NavItem, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPath: string;
  currentUser: User | null;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPath, currentUser, onLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Define base nav items
  const baseNavItems: NavItem[] = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Doctors', path: '/doctors' },
    { label: 'Hospitals', path: '/hospitals' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];

  // Dynamic Nav Items based on Auth
  const navItems = [...baseNavItems];
  if (currentUser) {
    if (currentUser.role === 'doctor') {
      navItems.push({ label: 'Doctor Dashboard', path: '/doctor-dashboard' });
    } else if (currentUser.role === 'hospital') {
      navItems.push({ label: 'Hospital Dashboard', path: '/hospital-dashboard' });
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Reveal animation observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, [currentPath]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [currentPath]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-slate-50">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <a href="#/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 md:h-14 md:w-14 overflow-hidden rounded-lg shadow-md transition-transform group-hover:scale-105">
               <img 
                 src="images/logo.jpg" 
                 alt="Quick Medicare Logo" 
                 className="w-full h-full object-cover"
                 onError={(e) => {
                   e.currentTarget.src = 'https://ui-avatars.com/api/?name=QM&background=1B4D3E&color=fff&size=128';
                 }}
               />
            </div>
            
            <div className="flex flex-col">
              <span className={`font-serif font-bold text-xl md:text-2xl leading-none tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                QUICK MEDICARE
              </span>
              <span className="text-[0.65rem] text-primary-700 font-bold tracking-[0.2em] uppercase mt-1">Healthcare Consultancy</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                className={`text-sm font-semibold tracking-wide transition-all hover:text-primary-700 relative group ${
                  currentPath === item.path ? 'text-primary-800' : 'text-slate-600'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary-600 transition-all duration-300 ${currentPath === item.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            ))}
            
            <div className="flex items-center gap-3 pl-4 border-l border-slate-300 ml-2">
              {currentUser ? (
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-slate-900">Hi, {currentUser.name}</span>
                    <span className="text-[10px] uppercase text-primary-600 font-bold tracking-wider">{currentUser.role}</span>
                  </div>
                  <button 
                    onClick={onLogout}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <>
                  <a
                    href="#/login"
                    className="text-sm font-bold text-slate-700 hover:text-primary-700 transition-colors"
                  >
                    Login
                  </a>
                  <a
                    href="#/register"
                    className="px-6 py-2.5 bg-primary-900 text-white text-sm font-bold rounded-full hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20 transform hover:-translate-y-0.5"
                  >
                    Register
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-slate-800 p-2 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        <div 
          className={`lg:hidden bg-white shadow-xl overflow-hidden transition-all duration-500 ease-in-out border-t border-slate-100 ${
            isMobileMenuOpen ? 'max-h-[700px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                className={`text-lg font-medium p-3 rounded-lg hover:bg-slate-50 flex justify-between items-center ${
                  currentPath === item.path ? 'text-primary-800 bg-primary-50' : 'text-slate-600'
                }`}
              >
                {item.label}
                {currentPath === item.path && <ChevronRight size={18} />}
              </a>
            ))}
            
            <div className="border-t border-slate-100 pt-4">
              {currentUser ? (
                <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="bg-primary-100 p-2 rounded-full text-primary-700">
                        <UserIcon size={20} />
                     </div>
                     <div>
                       <p className="font-bold text-slate-900">{currentUser.name}</p>
                       <p className="text-xs text-slate-500 uppercase">{currentUser.role}</p>
                     </div>
                   </div>
                   <button 
                     onClick={onLogout}
                     className="text-red-500 font-bold text-sm"
                   >
                     Logout
                   </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="#/login"
                    className="px-5 py-3 text-center border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    Login
                  </a>
                  <a
                    href="#/register"
                    className="px-5 py-3 text-center bg-primary-900 text-white font-bold rounded-xl hover:bg-primary-800 shadow-lg shadow-primary-900/20"
                  >
                    Register
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/917290834006" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} strokeWidth={2.5} />
        <span className="absolute right-full mr-4 bg-white text-slate-800 px-3 py-1 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with us
        </span>
      </a>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10 border-t-4 border-primary-600 relative overflow-hidden">
         <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded bg-white">
                  <img src="images/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="font-serif font-bold text-2xl block leading-none">Quick Medicare</span>
                  <span className="text-[10px] uppercase tracking-widest text-primary-400">Timely Doctors, Timeless Care</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Block 56, Karol Bagh,<br/>Delhi - 110005
              </p>
            </div>

            <div>
              <h3 className="font-serif font-bold text-lg mb-6 text-white border-b-2 border-primary-600 inline-block pb-1">Services</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li><a href="#/doctors" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Permanent Placement</a></li>
                <li><a href="#/doctors" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Locum Tenens</a></li>
                <li><a href="#/hospitals" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Hospital Staffing</a></li>
                <li><a href="#/hospitals" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> 24x7 Residents</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-bold text-lg mb-6 text-white border-b-2 border-primary-600 inline-block pb-1">Quick Links</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li><a href="#/about" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> About Us</a></li>
                <li><a href="#/blog" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Medical Blog</a></li>
                <li><a href="#/contact" className="hover:text-primary-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Contact Support</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-bold text-lg mb-6 text-white border-b-2 border-primary-600 inline-block pb-1">Contact Us</h3>
              <ul className="space-y-4 text-slate-300 text-sm">
                <li className="flex items-center gap-3 group">
                  <div className="bg-slate-800 p-2 rounded-full group-hover:bg-primary-600 transition-colors">
                    <Phone size={16} className="text-white" />
                  </div>
                  <div className="flex flex-col">
                    <a href="tel:+917290834006" className="hover:text-white transition-colors font-medium">+91 7290834006</a>
                    <a href="tel:+919711270429" className="hover:text-white transition-colors text-xs text-slate-400">+91 97112 70429</a>
                  </div>
                </li>
                <li className="flex items-center gap-3 group">
                  <div className="bg-slate-800 p-2 rounded-full group-hover:bg-primary-600 transition-colors">
                    <Mail size={16} className="text-white" />
                  </div>
                  <a href="mailto:quickmedicare.services@gmail.com" className="hover:text-white transition-colors break-all">quickmedicare.services@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Quick Medicare. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
