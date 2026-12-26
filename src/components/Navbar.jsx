import React, { useState } from 'react';
import { Menu, X, GraduationCap, Phone, Mail, MapPin, Camera, UserPlus } from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (pageId) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Bar with Contacts & Direct Info */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-blue-800/50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-blue-200">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Pakkudi, Pudukkottai, Tamil Nadu
            </span>
            <span className="hidden md:inline-block text-blue-400">|</span>
            <span className="flex items-center gap-1.5 text-blue-200">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <a href="mailto:senthilvelvidyalaya@gmail.com" className="hover:text-white transition-colors">
                senthilvelvidyalaya@gmail.com
              </a>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <span className="flex items-center gap-1.5 font-medium text-amber-300">
              <Phone className="w-3.5 h-3.5" />
              <a href="tel:9789277169" className="hover:underline">9789277169</a>
              <span className="text-blue-300">/</span>
              <a href="tel:9445987169" className="hover:underline">9445987169</a>
            </span>
            <span className="hidden sm:inline-block bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full text-xs font-semibold border border-amber-500/30">
              LKG to 8th Standard
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* School Brand */}
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-3 group text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-900 to-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="h-7 w-7 text-amber-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-blue-950 tracking-tight leading-none group-hover:text-blue-700 transition-colors">
                  SENTHILVEL VIDYALAYA
                </span>
                <span className="text-xs font-medium text-amber-600 uppercase tracking-widest mt-1">
                  Pakkudi, Pudukkottai &bull; Classes LKG - 8th
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-7">
              <button
                onClick={() => handleNav('home')}
                className={`font-semibold text-sm transition-colors ${
                  currentPage === 'home'
                    ? 'text-blue-800 border-b-2 border-blue-800 pb-1'
                    : 'text-slate-700 hover:text-blue-800'
                }`}
              >
                Home
              </button>

              <button
                onClick={() => handleNav('photos')}
                className={`font-semibold text-sm flex items-center gap-1.5 transition-colors ${
                  currentPage === 'photos'
                    ? 'text-blue-800 border-b-2 border-blue-800 pb-1'
                    : 'text-slate-700 hover:text-blue-800'
                }`}
              >
                <Camera className="w-4 h-4 text-blue-600" />
                <span>Photos</span>
              </button>

              <button
                onClick={() => handleNav('register')}
                className={`font-semibold text-sm flex items-center gap-1.5 transition-colors ${
                  currentPage === 'register'
                    ? 'text-blue-800 border-b-2 border-blue-800 pb-1'
                    : 'text-slate-700 hover:text-blue-800'
                }`}
              >
                <UserPlus className="w-4 h-4 text-emerald-600" />
                <span>Register (LKG - 8th)</span>
              </button>

              <button
                onClick={() => handleNav('register')}
                className="bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-800 hover:to-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm transform hover:-translate-y-0.5"
              >
                Apply Online
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-blue-900 hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-2 shadow-xl">
            <button
              onClick={() => handleNav('home')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold ${
                currentPage === 'home' ? 'bg-blue-50 text-blue-900' : 'text-slate-700'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav('photos')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold ${
                currentPage === 'photos' ? 'bg-blue-50 text-blue-900' : 'text-slate-700'
              }`}
            >
              📷 Photos
            </button>
            <button
              onClick={() => handleNav('register')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold ${
                currentPage === 'register' ? 'bg-blue-50 text-blue-900' : 'text-slate-700'
              }`}
            >
              ✍️ Register (LKG - 8th)
            </button>
            <div className="pt-2">
              <button
                onClick={() => handleNav('register')}
                className="block text-center w-full bg-blue-900 text-white font-semibold py-3 rounded-xl shadow hover:bg-blue-800"
              >
                Apply Online (LKG to 8th)
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
