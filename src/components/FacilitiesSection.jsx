import React from 'react';
import { 
  Building, BookOpen, Monitor, Shield, Bus, 
  Dumbbell, Droplets, ArrowRight 
} from 'lucide-react';

const FacilitiesSection = ({ setCurrentPage }) => {
  const facilities = [
    {
      title: 'Smart Audio-Visual Classrooms',
      desc: 'Spacious, well-ventilated classrooms equipped with multimedia visual aids to make concepts visual and memorable.',
      icon: <Monitor className="w-5 h-5 text-[#142B4A]" />
    },
    {
      title: 'Reading Library & Resource Center',
      desc: 'Carefully chosen collection of story books, general encyclopedias, picture books, and moral instruction classics.',
      icon: <BookOpen className="w-5 h-5 text-[#087E8B]" />
    },
    {
      title: 'Athletics Ground & Physical Fitness',
      desc: 'Expansive outdoor grounds for Kho-Kho, Volleyball, running athletics, and morning yoga drills under coach supervision.',
      icon: <Dumbbell className="w-5 h-5 text-[#142B4A]" />
    },
    {
      title: 'Safe Bus & Van Transport Coverage',
      desc: 'Fleet connecting Pakkudi, Alangudi, and Pudukkottai surrounding villages with verified and responsible drivers.',
      icon: <Bus className="w-5 h-5 text-[#087E8B]" />
    },
    {
      title: '24/7 CCTV Campus Vigilance',
      desc: 'Continuous monitoring of school entry/exit points, corridors, and perimeter grounds ensuring total child security.',
      icon: <Shield className="w-5 h-5 text-[#142B4A]" />
    },
    {
      title: 'Purified RO Water & Sanitized Restrooms',
      desc: 'Multi-stage RO drinking water stations and clean, separate restroom facilities maintained constantly by housekeeping staff.',
      icon: <Droplets className="w-5 h-5 text-[#E5B85C]" />
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-[#F3F6FA] font-sans border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <span className="text-xs font-black tracking-widest text-[#087E8B] uppercase bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            Infrastructure & Environment
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#142B4A] tracking-tight mt-3 mb-3">
            Campus Infrastructure at Pakkudi, Pudukkottai
          </h2>
          <div className="w-16 h-1 bg-[#E5B85C] mx-auto mb-4 rounded-full"></div>
          <p className="text-sm sm:text-base text-[#263746]">
            A secure, pollution-free, green school environment equipped with essential infrastructure for joyful and disciplined schooling.
          </p>
        </div>

        {/* 6 Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {facilities.map((f, idx) => (
            <div 
              key={idx} 
              className="p-7 rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-[#087E8B]/40 reveal-on-scroll sv-hover-card"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F3F6FA] border border-slate-200 flex items-center justify-center mb-5 sv-hover-icon">
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-[#142B4A] mb-2">
                {f.title}
              </h3>
              <p className="text-xs text-[#263746] leading-relaxed font-normal">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center reveal-on-scroll">
          <button
            onClick={() => setCurrentPage('facilities')}
            className="inline-flex items-center gap-2 bg-[#087E8B] hover:bg-[#066773] text-white font-bold text-xs px-8 py-4 rounded-full shadow-md transition-all uppercase tracking-wider transform hover:-translate-y-0.5"
          >
            <span>Explore Comprehensive Campus Facilities</span>
            <ArrowRight className="w-4 h-4 text-[#E5B85C]" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default FacilitiesSection;
