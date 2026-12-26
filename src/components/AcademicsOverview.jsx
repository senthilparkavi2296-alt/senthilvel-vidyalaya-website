import React, { useState } from 'react';
import { 
  BookOpen, ChevronRight, CheckCircle2, ArrowRight, 
  Baby, Sparkles, GraduationCap 
} from 'lucide-react';

const AcademicsOverview = ({ setCurrentPage }) => {
  const [activeStage, setActiveStage] = useState('early');

  const stages = {
    early: {
      name: 'Early Years Foundation',
      grades: 'L.K.G & U.K.G',
      age: 'Ages 3 to 5 Years',
      tag: 'Play-Based Experiential Learning',
      summary: 'Inspired by early-childhood constructivism, our Early Years program empowers young learners through sensory exploration, phonics immersion, motor coordination, and social confidence.',
      pillars: [
        'Phonics immersion, speech rhythm & expressive storytelling',
        'Montessori-inspired manipulatives & sensory play activities',
        'Gross-motor balancing drills & physical coordination',
        'Safe, nurturing classrooms with rounded safety furniture'
      ],
      subjects: ['Phonics & Early Reading', 'Number Sense & Counting', 'Rhymes & Expressive Speech', 'Creative Handcraft & Drawing']
    },
    primary: {
      name: 'Primary Wing',
      grades: 'Standards 1st to 5th',
      age: 'Ages 6 to 10 Years',
      tag: 'Core Academic Rigor & Concept Mastery',
      summary: 'Focuses on building a strong, balanced educational foundation across core subjects while integrating coding basics, scientific inquiry, expressive arts, and physical well-being.',
      pillars: [
        'Rigorous English grammar, reading circles & creative writing',
        'Mental arithmetic, arithmetic operations & geometry logic',
        'Environmental science exploration & real-world projects',
        'Moral science, ethical character, and daily yoga'
      ],
      subjects: ['English Literature & Grammar', 'Second Language', 'Mathematics', 'Environmental Studies (EVS)', 'Computer & Coding Basics', 'Physical Training & Yoga']
    },
    middle: {
      name: 'Middle School Wing',
      grades: 'Standards 6th to 8th',
      age: 'Ages 11 to 13 Years',
      tag: 'Real-World Inquiry & 21st-Century Skills',
      summary: 'Prepares students smoothly for secondary challenges by encouraging them to apply conceptual understandings to real-world scenarios through project-based learning and inquiry.',
      pillars: [
        'Integrated conceptual science (Physics, Chemistry, Biology)',
        'Higher mathematics, algebraic equations & logical proofs',
        'Comprehensive Social Sciences (History, Geography, Civics)',
        'Debating, athletic competitions & leadership skills'
      ],
      subjects: ['Advanced English', 'Second Language', 'Mathematics', 'General Science', 'Social Science', 'Computer IT & Digital Literacy', 'Health & Physical Education']
    }
  };

  const curr = stages[activeStage];

  return (
    <section id="academics" className="py-20 bg-[#f0f9ff] font-sans border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <span className="text-xs font-black tracking-widest text-[#0284c7] uppercase bg-sky-100 px-3.5 py-1.5 rounded-full border border-sky-200">
            Curriculum Pathways
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0369a1] tracking-tight mt-3 mb-3">
            Academic Framework: Classes LKG to 8th Standard
          </h2>
          <div className="w-16 h-1 bg-[#facc15] mx-auto mb-4 rounded-full"></div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our curriculum provides a broad, balanced educational foundation that motivates learners to be increasingly curious and discover the world with confidence.
          </p>
        </div>

        {/* 3 Stage Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10 reveal-on-scroll">
          <button
            onClick={() => setActiveStage('early')}
            className={`p-5 rounded-2xl text-left transition-all border ${
              activeStage === 'early'
                ? 'bg-white border-[#0284c7] shadow-md ring-2 ring-[#0284c7]/20'
                : 'bg-white/80 border-sky-100 hover:bg-white text-slate-600'
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Stage 1</span>
            <span className="text-base font-bold text-[#0369a1] block mt-0.5">Early Years (LKG & UKG)</span>
            <span className="text-xs text-slate-500">Ages 3 to 5 Years</span>
          </button>

          <button
            onClick={() => setActiveStage('primary')}
            className={`p-5 rounded-2xl text-left transition-all border ${
              activeStage === 'primary'
                ? 'bg-white border-[#0284c7] shadow-md ring-2 ring-[#0284c7]/20'
                : 'bg-white/80 border-sky-100 hover:bg-white text-slate-600'
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Stage 2</span>
            <span className="text-base font-bold text-[#0369a1] block mt-0.5">Primary Wing (Classes 1 - 5)</span>
            <span className="text-xs text-slate-500">Standards 1st to 5th</span>
          </button>

          <button
            onClick={() => setActiveStage('middle')}
            className={`p-5 rounded-2xl text-left transition-all border ${
              activeStage === 'middle'
                ? 'bg-white border-[#0284c7] shadow-md ring-2 ring-[#0284c7]/20'
                : 'bg-white/80 border-sky-100 hover:bg-white text-slate-600'
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Stage 3</span>
            <span className="text-base font-bold text-[#0369a1] block mt-0.5">Middle School (Classes 6 - 8)</span>
            <span className="text-xs text-slate-500">Standards 6th to 8th</span>
          </button>
        </div>

        {/* Detailed Stage Card */}
        <div className="bg-white rounded-3xl border border-sky-100 shadow-xl p-8 sm:p-12 mb-12 reveal-on-scroll">
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 bg-[#fef08a] px-3 py-1 rounded-full border border-yellow-300">
                  {curr.grades}
                </span>
                <span className="text-xs text-slate-400 font-medium">&bull; {curr.age}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0369a1] mt-2">{curr.name}</h3>
              <p className="text-xs font-semibold text-[#0284c7] mt-0.5">{curr.tag}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage('academics')}
                className="bg-sky-50 hover:bg-sky-100 text-[#0284c7] font-bold text-xs px-5 py-2.5 rounded-full transition-colors border border-sky-200"
              >
                Full Syllabus
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs px-6 py-2.5 rounded-full shadow transition-all"
              >
                Enroll for {curr.grades}
              </button>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 max-w-4xl font-normal">
            {curr.summary}
          </p>

          {/* Pillars & Methodology */}
          <div className="mb-8">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4">
              Key Instructional Highlights
            </h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {curr.pillars.map((pil, idx) => (
                <div key={idx} className="bg-sky-50/60 p-4 rounded-xl border border-sky-100 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] flex-shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-700 leading-snug">{pil}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prescribed Subjects */}
          <div className="pt-6 border-t border-sky-100">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              Core Academic Subjects
            </h4>
            <div className="flex flex-wrap gap-2">
              {curr.subjects.map((sub, idx) => (
                <span key={idx} className="bg-sky-50 text-[#0369a1] text-xs px-3.5 py-1.5 rounded-full font-bold border border-sky-200">
                  {sub}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AcademicsOverview;
