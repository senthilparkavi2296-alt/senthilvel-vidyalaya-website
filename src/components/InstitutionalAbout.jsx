import React from 'react';
import { 
  Award, Target, BookOpen, Compass, CheckCircle2, 
  ShieldCheck, HeartHandshake, PhoneCall, ArrowRight 
} from 'lucide-react';

const InstitutionalAbout = ({ setCurrentPage }) => {
  return (
    <section id="about" className="py-16 bg-slate-50 font-sans border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-slate-500 uppercase bg-slate-200/80 px-3 py-1 rounded">
            Institution Profile
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2747] tracking-tight mt-3 mb-2">
            Senthilvel Vidyalaya, Pakkudi
          </h2>
          <div className="w-16 h-1 bg-[#d99918] mx-auto mb-4"></div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Established with a vision to deliver structured, high-standard schooling to the children of Pakkudi and Pudukkottai district. We cater to foundational stages from <strong>Lower Kindergarten (LKG) up to 8th Standard</strong> with holistic child care and academic rigour.
          </p>
        </div>

        {/* 2-Column Institutional Feature: Leadership Desk & Core Vision */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-14" id="leadership">
          
          {/* Left: Message from the Desk */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-xl shadow-sm border border-slate-200">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              Leadership Desk
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0f2747] mt-1 mb-4 leading-snug">
              "Educating the Mind without Educating the Heart is No Education at All"
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
              Welcome to <strong>Senthilvel Vidyalaya</strong>. Our institution stands on the bedrock of moral discipline, child safety, and high-quality education. We believe that true learning takes place when children are nurtured with affection, encouragement, and experiential hands-on exploration.
            </p>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-6">
              Our campus provides an enriching atmosphere equipped with clean classrooms, dedicated teachers, sports grounds, and language coaching. Every student from LKG through 8th standard receives the individualized guidance necessary to build strong character and academic success.
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div>
                <p className="text-sm font-bold text-[#0f2747]">Management & Principal</p>
                <p className="text-xs text-slate-500">Senthilvel Vidyalaya &bull; Pakkudi, Pudukkottai</p>
              </div>
              <button
                onClick={() => setCurrentPage('about')}
                className="bg-slate-100 hover:bg-slate-200 text-[#0f2747] font-semibold text-xs px-4 py-2 rounded transition-colors"
              >
                Read Full Profile &rarr;
              </button>
            </div>
          </div>

          {/* Right: Key Facts & Stats Box */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-[#0f2747] text-white p-7 rounded-xl shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Salient Features</span>
              </h4>
              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Classes starting from <strong>LKG & UKG to 8th Standard</strong>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Activity-based early childhood learning with phonics & numeracy.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Strong focus on English spoken fluency & ethical values.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Safe van and bus coverage connecting Pakkudi & nearby towns.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Spacious open play area, athletics, and yoga sessions.</span>
                </li>
              </ul>
            </div>

            {/* Direct Helpline Pill */}
            <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Admission Enquiries</p>
                <p className="text-lg font-bold text-[#0f2747]">9789277169 / 9445987169</p>
                <p className="text-xs text-slate-500">senthilvelvidyalaya@gmail.com</p>
              </div>
              <a
                href="tel:9789277169"
                className="bg-[#0f2747] hover:bg-[#16355c] text-white p-3 rounded-full shadow-sm transition-all"
                aria-label="Call admissions"
              >
                <PhoneCall className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

        {/* 3 Pillars: Vision, Mission & Motto */}
        <div className="grid md:grid-cols-3 gap-6" id="vision">
          
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#0f2747] mb-2">Our Mission</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              To provide child-centered, stress-free foundational education that kindles curiosity, builds cognitive reasoning, and instills lifelong ethical habits in every student.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-amber-800 flex items-center justify-center mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#0f2747] mb-2">Our Vision</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              To be the premier school of choice in Pudukkottai district known for scholastic integrity, compassionate character development, and holistic student growth.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#0f2747] mb-2">Our Motto</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>"Educate, Enlighten, Empower"</strong> &mdash; preparing young children to be confident thinkers, responsible citizens, and kind human beings.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default InstitutionalAbout;
