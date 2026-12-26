import React from 'react';
import { BookOpen, Phone, Mail, MapPin, ArrowUp, Lock } from 'lucide-react';

const InstitutionalFooter = ({ setCurrentPage, isAdminLoggedIn }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminClick = () => {
    setCurrentPage('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (pageId) => {
    setCurrentPage(pageId);
    scrollToTop();
  };

  return (
    <footer className="bg-[#142B4A] text-slate-200 font-sans border-t-4 border-[#E5B85C]">
      {/* Upper Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: School Identity (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white p-0.5 border-2 border-[#E5B85C] flex items-center justify-center shadow-md overflow-hidden flex-shrink-0">
                <img
                  src="/images/senthilvel-vidyalaya-logo.jpg"
                  alt="Senthilvel Vidyalaya Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <span className="text-lg font-black text-white tracking-wide block leading-none">
                  SENTHILVEL VIDYALAYA
                </span>
                <span className="text-[10px] text-[#E5B85C] uppercase tracking-widest font-black mt-1 block">
                  Educate &bull; Enlighten &bull; Empower
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Recognized co-educational primary and middle school established to provide value-based education from <strong>Lower Kindergarten (LKG) to 8th Standard</strong>. Dedicated to character formation and joyful learning in Pakkudi, Pudukkottai.
            </p>

            <div className="pt-2">
              <span className="inline-block bg-white/10 border border-[#E5B85C]/40 text-[#E5B85C] text-[11px] px-3.5 py-1.5 rounded-full font-bold">
                Admissions Open &bull; LKG to 8th Standard
              </span>
            </div>
          </div>

          {/* Col 2: Institutional Backpages (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#E5B85C] border-b border-white/15 pb-2">
              Institutional Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => navigateTo('home')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Home Page
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('about')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; About Us & Profile
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('leadership')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Leadership & Principal Desk
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('academics')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Curriculum (Classes LKG - 8th)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('facilities')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Campus & Infrastructure
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('admission-process')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Admission Guidelines
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('student-life')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Student Life & Clubs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('photos')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Photo Gallery & Events
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('register')}
                  className="hover:text-white transition-colors text-left text-[#E5B85C] font-bold"
                >
                  &rsaquo; Online Admission Registration
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('contact')}
                  className="hover:text-[#E5B85C] transition-colors text-left text-slate-300"
                >
                  &rsaquo; Contact & Location Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Address & Help Line (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#E5B85C] border-b border-white/15 pb-2">
              Communication Address
            </h4>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E5B85C] mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Senthilvel Vidyalaya</strong><br />
                  Pakkudi, Pudukkottai District,<br />
                  Tamil Nadu &ndash; 622001, India
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E5B85C] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:9789277169" className="block font-bold text-white hover:text-[#E5B85C]">
                    +91 9789277169
                  </a>
                  <a href="tel:9445987169" className="block font-bold text-white hover:text-[#E5B85C]">
                    +91 9445987169
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#E5B85C] flex-shrink-0" />
                <a href="mailto:senthilvelvidyalaya@gmail.com" className="hover:text-[#E5B85C] break-all">
                  senthilvelvidyalaya@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Downest Bar (Darker Navy Bottom Bar with Discreet Admin Login) */}
      <div className="bg-[#0e1e36] border-t border-white/10 py-4 px-4 text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} <strong>Senthilvel Vidyalaya</strong>, Pakkudi, Pudukkottai. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            {/* Small discreet admin button in downest footer */}
            <button
              onClick={handleAdminClick}
              className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors py-0.5 px-1.5 rounded hover:bg-white/10 border border-transparent hover:border-white/20"
              title="Administrative Portal"
            >
              <Lock className="w-3 h-3 text-slate-400" />
              <span>{isAdminLoggedIn ? 'admin panel' : 'admin login'}</span>
            </button>

            <span className="text-slate-600">|</span>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default InstitutionalFooter;
