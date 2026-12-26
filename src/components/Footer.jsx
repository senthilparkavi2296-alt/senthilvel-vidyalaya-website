import React from 'react';
import { GraduationCap, Phone, Mail, MapPin, ArrowUp, Lock } from 'lucide-react';

const Footer = ({ setCurrentPage, isAdminLoggedIn }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminClick = () => {
    setCurrentPage('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: About Brand */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-amber-300 shadow">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                SENTHILVEL VIDYALAYA
              </span>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Providing holistic education from <strong>LKG to 8th Standard</strong>. Dedicated to character formation, foundational academic mastery, and child wellbeing at Pakkudi, Pudukkottai.
            </p>

            <div className="pt-2">
              <span className="inline-block bg-blue-900/50 border border-blue-700/50 text-blue-200 text-xs px-3 py-1 rounded-full font-semibold">
                Admission Open &bull; Classes LKG - 8th
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Pages</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => { setCurrentPage('home'); scrollToTop(); }}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('photos'); scrollToTop(); }}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Photos / Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('register'); scrollToTop(); }}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Register Application (LKG - 8th)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact Information */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Contact Info</h4>
            
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <span>Pakkudi, Pudukkottai, Tamil Nadu</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <div className="space-y-0.5">
                  <a href="tel:9789277169" className="block text-slate-200 hover:text-amber-400 font-semibold">
                    +91 9789277169
                  </a>
                  <a href="tel:9445987169" className="block text-slate-200 hover:text-amber-400 font-semibold">
                    +91 9445987169
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="mailto:senthilvelvidyalaya@gmail.com" className="text-slate-200 hover:text-amber-400 break-all">
                  senthilvelvidyalaya@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits, Discreet Admin Login, & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} Senthilvel Vidyalaya, Pakkudi, Pudukkottai. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {/* Small discreet Admin Login button in the downest section */}
            <button
              onClick={handleAdminClick}
              className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-400 transition-colors py-1 px-2 rounded hover:bg-slate-900 border border-transparent hover:border-slate-800"
              title="Staff & Management Login"
            >
              <Lock className="w-3 h-3 text-slate-500" />
              <span>{isAdminLoggedIn ? 'admin panel' : 'admin login'}</span>
            </button>

            <span className="text-slate-800">|</span>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition-colors p-1"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
