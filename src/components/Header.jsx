import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, ChevronDown, Menu, X, 
  BookOpen, Clock, Camera, UserPlus, ArrowRight 
} from 'lucide-react';

const Header = ({ currentPage, setCurrentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigateTo = (pageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tickerItems = [
    { text: "ADMISSIONS OPEN: Academic Session enrolment for Classes L.K.G to 8th Standard is underway.", isHighlight: true },
    { text: "CAMPUS TRANSPORT: Safe School Van & Bus routes operational across Pakkudi, Alangudi & neighboring sectors.", isHighlight: false },
    { text: "ADMISSION HELPLINE: Call 9789277169 / 9445987169 (Office hours: 8:30 AM to 5:00 PM).", isHighlight: false },
    { text: "EXCELLENCE IN EDUCATION: Concept-first thinking, coding foundations, spoken English & modern activity labs.", isHighlight: false },
    { text: "DIRECT EMAIL: Send admissions inquiries to senthilvelvidyalaya@gmail.com.", isHighlight: false }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm font-sans">
      
      {/* 1. TOP UTILITY STRIP (Royal Navy Blue #142B4A with Soft Gold #E5B85C Callouts) */}
      <div className="bg-[#142B4A] text-white text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          {/* Left contact info */}
          <div className="flex items-center gap-4 flex-wrap text-slate-200">
            <span className="flex items-center gap-1.5 hover:text-[#E5B85C] transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#E5B85C] flex-shrink-0" />
              <span>Pakkudi, Pudukkottai, Tamil Nadu</span>
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="flex items-center gap-1.5 hover:text-[#E5B85C] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#E5B85C] flex-shrink-0" />
              <a href="mailto:senthilvelvidyalaya@gmail.com">senthilvelvidyalaya@gmail.com</a>
            </span>
          </div>

          {/* Right quick phone & hours */}
          <div className="flex items-center gap-4 ml-auto text-slate-200">
            <span className="flex items-center gap-1.5 font-bold text-[#E5B85C]">
              <Phone className="w-3.5 h-3.5" />
              <a href="tel:9789277169" className="hover:underline">9789277169</a>
              <span className="text-slate-400">/</span>
              <a href="tel:9445987169" className="hover:underline">9445987169</a>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-300 pl-2 border-l border-white/20">
              <Clock className="w-3 h-3" /> Mon&ndash;Sat: 8:30 AM &ndash; 5:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN LOGO & BRANDING BAR (Pure White with Royal Navy & Teal Accents) */}
      <div className="bg-white border-b border-slate-200 py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & School Name */}
          <button 
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-3.5 text-left group"
          >
            {/* School Crest Emblem */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-0.5 flex items-center justify-center flex-shrink-0 border-2 border-[#E5B85C] shadow-sm overflow-hidden">
              <img
                src="/images/senthilvel-vidyalaya-logo.jpg"
                alt="Senthilvel Vidyalaya Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            {/* School Titles */}
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-[#087E8B] uppercase tracking-wider flex items-center gap-1.5">
                <span>Recognized Educational Institution</span>
                <span className="text-slate-300">&bull;</span>
                <span className="text-[#263746] font-semibold">Pakkudi, Pudukkottai</span>
              </span>
              <span className="text-xl sm:text-2xl md:text-3xl font-black text-[#142B4A] tracking-tight leading-none group-hover:text-[#087E8B] transition-colors">
                SENTHILVEL VIDYALAYA
              </span>
              <span className="text-xs text-[#263746] mt-1 flex flex-wrap items-center gap-1.5 font-medium">
                <span className="text-[#087E8B] font-bold uppercase tracking-wide">Primary & Middle School</span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span>Co-Educational &bull; Classes L.K.G to 8th Standard</span>
              </span>
            </div>
          </button>

          {/* Desktop Right Action Pill */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="text-right">
              <span className="text-[10px] tracking-widest uppercase font-extrabold text-slate-400 block">Admissions Helpdesk</span>
              <span className="text-sm font-black text-[#142B4A] block">9789277169</span>
            </div>
            <button
              onClick={() => navigateTo('register')}
              className="bg-[#087E8B] hover:bg-[#066773] text-white font-bold px-6 py-2.5 rounded-full text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center gap-1.5 transform hover:-translate-y-0.5"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#F3F6FA] text-[#142B4A] hover:bg-slate-200 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MAIN NAVIGATION BAR (Royal Navy Blue #142B4A with White Text & Soft Gold Highlight) */}
      <nav className="bg-[#142B4A] text-white hidden lg:block border-b-2 border-[#E5B85C]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            
            <div className="flex items-center space-x-1 font-bold text-xs uppercase tracking-wider">
              {/* HEADING 1: HOME */}
              <button
                onClick={() => navigateTo('home')}
                className={`py-3.5 px-4 hover:bg-white/10 hover:text-[#E5B85C] transition-colors ${
                  currentPage === 'home' ? 'bg-white/10 text-[#E5B85C] border-b-2 border-[#E5B85C]' : 'text-white'
                }`}
              >
                Home
              </button>

              {/* HEADING 2: ABOUT US */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('about')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => navigateTo('about')}
                  className={`py-3.5 px-4 flex items-center gap-1 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors ${
                    currentPage === 'about' || currentPage === 'leadership' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                  }`}
                >
                  <span>About Us</span>
                  <ChevronDown className="w-3.5 h-3.5 text-sky-200" />
                </button>
                {activeDropdown === 'about' && (
                  <div className="absolute left-0 top-full w-56 bg-white text-slate-800 shadow-xl border-t-2 border-[#facc15] py-2 rounded-b-md text-xs normal-case font-bold z-50">
                    <button onClick={() => navigateTo('about')} className="block w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-[#0284c7]">Overview & Vision</button>
                    <button onClick={() => navigateTo('leadership')} className="block w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-[#0284c7]">Leadership & Principal Desk</button>
                  </div>
                )}
              </div>

              {/* HEADING 3: CURRICULUM */}
              <button
                onClick={() => navigateTo('academics')}
                className={`py-3.5 px-4 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors ${
                  currentPage === 'academics' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                }`}
              >
                Curriculum (LKG - 8th)
              </button>

              {/* HEADING 4: FACILITIES */}
              <button
                onClick={() => navigateTo('facilities')}
                className={`py-3.5 px-4 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors ${
                  currentPage === 'facilities' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                }`}
              >
                Campus Facilities
              </button>

              {/* HEADING 5: ADMISSIONS */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('admissions')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => navigateTo('admission-process')}
                  className={`py-3.5 px-4 flex items-center gap-1 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors ${
                    currentPage === 'register' || currentPage === 'admission-process' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                  }`}
                >
                  <span>Admissions</span>
                  <ChevronDown className="w-3.5 h-3.5 text-sky-200" />
                </button>
                {activeDropdown === 'admissions' && (
                  <div className="absolute left-0 top-full w-60 bg-white text-slate-800 shadow-xl border-t-2 border-[#facc15] py-2 rounded-b-md text-xs normal-case font-bold z-50">
                    <button onClick={() => navigateTo('admission-process')} className="block w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-[#0284c7]">Admission Process & Guidelines</button>
                    <button onClick={() => navigateTo('register')} className="block w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-[#0284c7]">Online Registration Form</button>
                  </div>
                )}
              </div>

              {/* HEADING 6: STUDENT LIFE */}
              <button
                onClick={() => navigateTo('student-life')}
                className={`py-3.5 px-4 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors ${
                  currentPage === 'student-life' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                }`}
              >
                Student Life & Clubs
              </button>

              {/* HEADING 7: GALLERY */}
              <button
                onClick={() => navigateTo('photos')}
                className={`py-3.5 px-4 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors flex items-center gap-1.5 ${
                  currentPage === 'photos' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-sky-200" />
                <span>Gallery</span>
              </button>

              {/* HEADING 8: CONTACT */}
              <button
                onClick={() => navigateTo('contact')}
                className={`py-3.5 px-4 hover:bg-[#0369a1] hover:text-[#facc15] transition-colors ${
                  currentPage === 'contact' ? 'bg-[#0369a1] text-[#facc15] border-b-2 border-[#facc15]' : 'text-white'
                }`}
              >
                Contact Us
              </button>
            </div>

            {/* Quick Yellow Action CTA */}
            <div className="py-2">
              <button
                onClick={() => navigateTo('register')}
                className="bg-[#facc15] hover:bg-[#eab308] text-slate-900 font-bold px-4 py-2 rounded-full text-xs uppercase tracking-wider shadow transition-all flex items-center gap-1.5 border border-yellow-300"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Apply Online</span>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* 4. MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0284c7] text-white border-b-4 border-[#facc15] px-4 py-4 space-y-2 text-sm font-bold shadow-xl">
          <button
            onClick={() => navigateTo('home')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'home' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo('about')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'about' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            About Us & Profile
          </button>
          <button
            onClick={() => navigateTo('leadership')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'leadership' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Leadership & Principal Desk
          </button>
          <button
            onClick={() => navigateTo('academics')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'academics' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Curriculum (LKG - 8th)
          </button>
          <button
            onClick={() => navigateTo('facilities')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'facilities' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Campus Facilities
          </button>
          <button
            onClick={() => navigateTo('admission-process')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'admission-process' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Admission Guidelines
          </button>
          <button
            onClick={() => navigateTo('student-life')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 ${currentPage === 'student-life' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Student Life & Clubs
          </button>
          <button
            onClick={() => navigateTo('photos')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] border-b border-sky-500 text-sky-100 ${currentPage === 'photos' ? 'bg-[#0369a1]' : ''}`}
          >
            Photo Gallery
          </button>
          <button
            onClick={() => navigateTo('register')}
            className="block w-full text-left py-2 px-3 rounded bg-[#facc15] text-slate-950 font-black"
          >
            Register Student Online (LKG to 8th)
          </button>
          <button
            onClick={() => navigateTo('contact')}
            className={`block w-full text-left py-2 px-3 rounded hover:bg-[#0369a1] ${currentPage === 'contact' ? 'bg-[#0369a1] text-[#facc15]' : ''}`}
          >
            Contact School Office
          </button>
        </div>
      )}

      {/* 5. CONTINUOUS TICKER MARQUEE (Light Blue & Yellow) */}
      <div className="bg-[#fef9c3] border-b border-yellow-200 text-slate-800 text-xs flex items-center overflow-hidden">
        {/* Fixed Header Badge */}
        <div className="bg-[#facc15] text-slate-900 font-black px-4 py-2 text-[11px] uppercase tracking-wider flex items-center gap-1.5 flex-shrink-0 z-10 shadow-sm border-r border-yellow-300">
          <span className="w-2 h-2 rounded-full bg-[#0284c7] animate-pulse"></span>
          <span>Announcements:</span>
        </div>

        {/* Moving Ticker Strip */}
        <div className="overflow-hidden whitespace-nowrap flex-1 py-1.5 cursor-pointer" onClick={() => navigateTo('register')}>
          <div className="animate-ticker-continuous flex items-center">
            {tickerItems.map((item, idx) => (
              <span key={`a-${idx}`} className="inline-flex items-center gap-2 mx-6 font-semibold text-xs text-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] flex-shrink-0"></span>
                <span className={item.isHighlight ? "font-black text-[#0369a1] bg-yellow-200/80 px-2 py-0.5 rounded" : ""}>
                  {item.text}
                </span>
                <span className="text-yellow-600 font-bold ml-2">&bull;</span>
              </span>
            ))}
            {tickerItems.map((item, idx) => (
              <span key={`b-${idx}`} className="inline-flex items-center gap-2 mx-6 font-semibold text-xs text-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] flex-shrink-0"></span>
                <span className={item.isHighlight ? "font-black text-[#0369a1] bg-yellow-200/80 px-2 py-0.5 rounded" : ""}>
                  {item.text}
                </span>
                <span className="text-yellow-600 font-bold ml-2">&bull;</span>
              </span>
            ))}
          </div>
        </div>

        {/* Action Link */}
        <button
          onClick={() => navigateTo('register')}
          className="hidden md:flex items-center gap-1 bg-[#0284c7] hover:bg-[#0369a1] text-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors flex-shrink-0"
        >
          <span>Enroll</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

    </header>
  );
};

export default Header;
