import React from 'react';
import { 
  Building, Monitor, BookOpen, Dumbbell, Bus, 
  ShieldCheck, Droplets, Sparkles, CheckCircle2, Phone 
} from 'lucide-react';

const FacilitiesPage = ({ setCurrentPage }) => {
  const facilityDetails = [
    {
      title: 'Smart Learning Spaces & Audio-Visual Classrooms',
      category: 'Academic Infrastructure',
      desc: 'All classrooms are spacious, brightly lit, well-ventilated, and equipped with modern audiovisual presentation tools to translate abstract concepts into engaging visual experiences.',
      features: ['Ergonomic student desks and chairs', 'Display boards for student artwork and projects', 'High-speed internet access for educational media', 'Optimized acoustics and child-safe electrical fixtures']
    },
    {
      title: 'Comprehensive Library & Reading Hall',
      category: 'Knowledge Hub',
      desc: 'Our library is stocked with carefully curated age-appropriate fiction, non-fiction, pictorial storybooks, science encyclopedias, and moral instruction classics.',
      features: ['Dedicated reading time in regular weekly timetables', 'Encouraging independent research from Class 3 upwards', 'Comfortable seating with peaceful reading atmosphere', 'Librarian-guided book recommendations']
    },
    {
      title: 'Sports Grounds, Athletics & Physical Education',
      category: 'Sports & Fitness',
      desc: 'Physical education is integral to our curriculum. Our expansive outdoor school grounds host physical conditioning, team sports, and annual athletics events.',
      features: ['Kho-Kho, Volleyball, and Badminton courts', 'Dedicated running tracks and sprint areas', 'Morning Yoga and freehand drill sessions', 'Qualified physical education instructors on campus']
    },
    {
      title: 'Dedicated School Bus & Van Transport System',
      category: 'Transportation',
      desc: 'We operate a dedicated transport fleet covering Pakkudi, Alangudi, and surrounding Pudukkottai rural and town stops with prioritized child safety.',
      features: ['Experienced, verified, and responsible drivers', 'Support staff accompanying younger students', 'Carefully planned pickup and drop routes', 'Direct emergency communication channels with school office']
    },
    {
      title: 'CCTV Surveillance & 24/7 Campus Security',
      category: 'Safety & Vigilance',
      desc: 'Child safety is paramount. The campus is guarded with high-definition CCTV cameras covering entry gates, perimeter walls, corridors, and school common areas.',
      features: ['Strict visitor identity verification protocols', 'Monitored gates throughout school hours', 'Fire safety appliances and regular drill protocols', 'Zero tolerance for bullying and strict anti-ragging policies']
    },
    {
      title: 'Hygienic RO Water & Sanitized Restrooms',
      category: 'Health & Hygiene',
      desc: 'We ensure safe, pristine campus hygiene with commercial Reverse Osmosis (RO) purified drinking water stations and sanitized, separate restroom facilities.',
      features: ['Multi-stage RO filtration plants tested periodically', 'Dedicated housekeeping staff for constant cleanliness', 'Separate, child-friendly restrooms for boys and girls', 'First aid medical dispensary on standby']
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans pb-16">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#0f284e] via-[#1a3c6d] to-[#0f284e] text-white py-14 border-b-4 border-[#800020]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-white/10 px-3 py-1 rounded">
                Campus Infrastructure
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 text-white">
                Facilities & Environment
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                A modern, safe, and child-friendly school environment established in Pakkudi, Pudukkottai.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-400">Home</button>
              <span>/</span>
              <span className="text-amber-400 font-bold">Facilities</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        
        {/* Intro Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-[#0f284e]">
              Built for Safety, Comfort, and Inspired Learning
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Every square foot of Senthilvel Vidyalaya is thoughtfully designed to facilitate active student learning, athletic rigor, and uninterrupted peace of mind for parents.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('register')}
            className="bg-[#800020] hover:bg-[#600018] text-white font-black text-xs px-6 py-3 rounded shadow transition-all uppercase tracking-wider flex-shrink-0"
          >
            Apply for Admission
          </button>
        </div>

        {/* 6 Comprehensive Infrastructure Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilityDetails.map((fac, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:border-[#800020] sv-hover-card">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#800020] bg-rose-50 px-2.5 py-1 rounded inline-block mb-3 border border-rose-100">
                  {fac.category}
                </span>
                <h3 className="text-base font-black text-slate-900 mb-2 leading-snug">
                  {fac.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {fac.desc}
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Features:</h4>
                  {fac.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transport Routes Info Box */}
        <div className="bg-[#0f284e] text-white rounded-xl p-8 shadow-md">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="text-xs font-black uppercase tracking-widest text-amber-300">Coverage Area</span>
              <h3 className="text-xl sm:text-2xl font-black">
                Safe School Bus & Van Transport Routes
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Our vehicles cover multiple scheduled pickup points across Pakkudi, Alangudi, Pudukkottai town outskirts, and neighboring rural hamlets. To confirm whether your residential area falls along our designated stops, please contact the administrative desk.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <a
                href="tel:9789277169"
                className="bg-amber-400 hover:bg-amber-300 text-[#0f284e] font-black text-xs px-5 py-3 rounded text-center transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Transport Desk</span>
              </a>
              <button
                onClick={() => setCurrentPage('contact')}
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-3 rounded text-center border border-white/20 transition-colors"
              >
                View Contact Office
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FacilitiesPage;
