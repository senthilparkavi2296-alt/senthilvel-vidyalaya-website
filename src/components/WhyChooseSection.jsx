import React from 'react';
import { 
  Building, BookOpen, Users, ShieldCheck, 
  Sparkles, CheckCircle2, ChevronRight, PhoneCall, ArrowRight, Heart 
} from 'lucide-react';

const WhyChooseSection = ({ setCurrentPage }) => {
  const pillars = [
    {
      title: 'Global Thinking, Local Roots',
      desc: 'Early focus on English language fluency, coding literacy, arithmetic reasoning, and conceptual discovery paired with cultural humility and discipline.',
      number: '01'
    },
    {
      title: 'Attentive Mentorship Ratio',
      desc: 'Thoughtfully maintained classroom numbers allowing educators to guide every child’s individual academic progression and emotional growth.',
      number: '02'
    },
    {
      title: 'Character & Ethical Foundations',
      desc: 'Daily emphasis on honesty, mutual respect, civic duties, humility, and positive teamwork among students from early childhood.',
      number: '03'
    },
    {
      title: 'Verified Child Safety & Transit',
      desc: 'CCTV surveillance, RO drinking water, clean sanitation, and reliable bus/van connectivity across Pakkudi and Pudukkottai.',
      number: '04'
    }
  ];

  return (
    <section className="py-20 bg-white font-sans border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <span className="text-xs font-black tracking-widest text-[#087E8B] uppercase bg-[#F3F6FA] px-3.5 py-1.5 rounded-full border border-slate-200">
            Why Senthilvel Vidyalaya
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#142B4A] tracking-tight mt-3 mb-2">
            Nurturing Young Thinkers, Building Character
          </h2>
          <div className="w-16 h-1 bg-[#E5B85C] mx-auto mb-4 rounded-full"></div>
          <p className="text-sm sm:text-base text-[#263746] leading-relaxed">
            Delivering structured, value-driven schooling with focused individual care from Lower Kindergarten (LKG) to 8th Standard in Pakkudi, Pudukkottai.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((p, idx) => (
            <div 
              key={idx}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-[#087E8B]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between reveal-on-scroll group"
            >
              <div>
                <span className="text-3xl font-black text-slate-300 group-hover:text-[#E5B85C] transition-colors block mb-4">
                  {p.number}
                </span>
                <h3 className="font-bold text-lg text-[#142B4A] mb-2 leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs text-[#263746] leading-relaxed font-normal">
                  {p.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-[#087E8B]">
                <span>Read details</span>
                <ChevronRight className="w-3.5 h-3.5 ml-1 text-[#E5B85C]" />
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Strip (Royal Navy Blue & Elegant Teal) */}
        <div className="bg-[#142B4A] rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 reveal-on-scroll border border-slate-800">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-black uppercase tracking-widest text-[#E5B85C] bg-white/10 px-3 py-1 rounded-full border border-[#E5B85C]/30 inline-block">
              Admissions Open for Classes LKG to 8th
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Ready to Give Your Child the Best Start?
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl font-normal">
              Visit our Pakkudi campus or speak directly with our admissions desk to obtain guidelines, syllabus information, and transport route schedules.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <button
              onClick={() => setCurrentPage('register')}
              className="bg-[#087E8B] hover:bg-[#066773] text-white font-bold text-xs px-8 py-4 rounded-full shadow-lg uppercase tracking-wider transition-all transform hover:-translate-y-0.5"
            >
              Online Admission Form
            </button>
            <a
              href="tel:9789277169"
              className="bg-white hover:bg-[#F3F6FA] text-[#142B4A] font-bold text-xs px-7 py-4 rounded-full border border-[#142B4A] transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#087E8B]" />
              <span>Call 9789277169</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;
