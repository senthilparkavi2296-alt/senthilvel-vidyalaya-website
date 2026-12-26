import React, { useState } from 'react';
import { 
  Building2, GraduationCap, Compass, BookOpen, 
  CheckCircle2, ArrowRight, ShieldCheck, Clock, Users, Calendar, Award 
} from 'lucide-react';

const AcademicsPage = ({ setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState('kindergarten');

  const divisions = {
    kindergarten: {
      name: 'Kindergarten Wing',
      standards: 'L.K.G & U.K.G',
      ageGroup: 'Ages 3 to 5 Years',
      tagline: 'Early Childhood Care & Foundational Education',
      description: 'Our Kindergarten section offers a safe, joyous, and stimulating space where early literacy, social manners, sensory stimulation, and gross-motor coordination are lovingly nurtured.',
      curriculumFramework: [
        { title: 'Phonics & Speech', text: 'Systematic letter-sound correspondence, vocabulary games, rhymes, and expressive conversation.' },
        { title: 'Numeracy Sense', text: 'Hands-on counting manipulatives, shape recognition, pattern puzzles, and spatial awareness.' },
        { title: 'Creative Arts', text: 'Freehand coloring, clay modeling, finger painting, and fine-motor activities.' },
        { title: 'Social Habits', text: 'Circle-time sharing, dining etiquette, personal hygiene, and kindness toward peers.' }
      ],
      subjects: ['English Phonics & Early Reading', 'Early Mathematical Concepts', 'Rhymes & Expressive Storytelling', 'General Environmental Awareness', 'Creative Art & Handcraft']
    },
    primary: {
      name: 'Primary Wing',
      standards: 'Standards I to V',
      ageGroup: 'Ages 6 to 10 Years',
      tagline: 'Foundational Academic Rigor & Concept Mastery',
      description: 'Providing a structured, concept-driven curriculum focused on mastering the fundamentals of English communication, mathematics, environmental science, and computer literacy under dedicated teacher guidance.',
      curriculumFramework: [
        { title: 'Language Arts', text: 'Comprehensive English grammar, reading comprehension circles, creative writing, and spoken fluency.' },
        { title: 'Mathematics', text: 'Mental arithmetic, operations, fractions, basic geometry, and real-life mathematical word problems.' },
        { title: 'Environmental Studies (EVS)', text: 'Scientific inquiry into natural systems, community helpers, plant and animal biology, and health.' },
        { title: 'Character Building', text: 'Weekly moral science lessons, civic responsibility, group collaboration, and morning yoga.' }
      ],
      subjects: ['English Literature & Grammar', 'Second Language', 'Mathematics', 'Environmental Studies (EVS)', 'Computer Science Fundamentals', 'Physical Education & Yoga']
    },
    middle: {
      name: 'Middle School Wing',
      standards: 'Standards VI to VIII',
      ageGroup: 'Ages 11 to 13 Years',
      tagline: 'Scholastic Depth & Analytical Inquiry',
      description: 'Cultivating critical thinking, research-minded inquiry, and subject mastery. Prepares students systematically for higher-secondary academic discipline and competitive assessments.',
      curriculumFramework: [
        { title: 'General Science', text: 'Fundamental principles of Physics, basic chemical reactions, and cellular/plant biological systems.' },
        { title: 'Higher Mathematics', text: 'Algebraic equations, Euclidean geometry, rational numbers, data handling, and logical problem solving.' },
        { title: 'Social Sciences', text: 'In-depth Indian history, geographical landscapes, climate patterns, civics, and democratic principles.' },
        { title: 'Co-Curricular Depth', text: 'Debating societies, athletic training, science models, elocution, and student leadership.' }
      ],
      subjects: ['English Language & Literature', 'Second Language', 'Mathematics', 'General Science', 'Social Science', 'Computer Fundamentals & IT', 'Health & Physical Education']
    }
  };

  const active = divisions[activeTab];

  return (
    <div className="bg-slate-50 min-h-screen font-sans pb-16">
      {/* Header Banner */}
      <div className="bg-[#0f2747] text-white py-14 border-b-2 border-[#d99918]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded">
                Academic Curriculum
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 text-white">
                School Curriculum & Standards
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Structured pedagogical stages from Lower Kindergarten to 8th Standard at Senthilvel Vidyalaya, Pakkudi.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-300">Home</button>
              <span>/</span>
              <span className="text-amber-300 font-bold">Academics</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        
        {/* Tier Switcher Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl mx-auto">
          <button
            onClick={() => setActiveTab('kindergarten')}
            className={`p-4 rounded-lg text-left transition-all border ${
              activeTab === 'kindergarten'
                ? 'bg-white border-[#0f2747] shadow-sm ring-1 ring-[#0f2747]'
                : 'bg-white/80 border-slate-200 hover:bg-white text-slate-600'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Division 1</span>
            <span className="text-sm font-bold text-[#0f2747] block mt-0.5">Kindergarten Wing</span>
            <span className="text-xs text-slate-500">L.K.G & U.K.G</span>
          </button>

          <button
            onClick={() => setActiveTab('primary')}
            className={`p-4 rounded-lg text-left transition-all border ${
              activeTab === 'primary'
                ? 'bg-white border-[#0f2747] shadow-sm ring-1 ring-[#0f2747]'
                : 'bg-white/80 border-slate-200 hover:bg-white text-slate-600'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Division 2</span>
            <span className="text-sm font-bold text-[#0f2747] block mt-0.5">Primary Wing</span>
            <span className="text-xs text-slate-500">Standards I to V</span>
          </button>

          <button
            onClick={() => setActiveTab('middle')}
            className={`p-4 rounded-lg text-left transition-all border ${
              activeTab === 'middle'
                ? 'bg-white border-[#0f2747] shadow-sm ring-1 ring-[#0f2747]'
                : 'bg-white/80 border-slate-200 hover:bg-white text-slate-600'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Division 3</span>
            <span className="text-sm font-bold text-[#0f2747] block mt-0.5">Middle School</span>
            <span className="text-xs text-slate-500">Standards VI to VIII</span>
          </button>
        </div>

        {/* Detailed Division View */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded border border-amber-200/60">
                  {active.standards}
                </span>
                <span className="text-xs text-slate-500">&bull; {active.ageGroup}</span>
              </div>
              <h2 className="text-2xl font-bold text-[#0f2747] mt-2">{active.name}</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">{active.tagline}</p>
            </div>

            <button
              onClick={() => setCurrentPage('register')}
              className="bg-[#0f2747] hover:bg-[#16355c] text-white font-semibold text-xs px-5 py-2.5 rounded transition-colors shadow-sm"
            >
              Enroll for {active.standards}
            </button>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed mb-8 max-w-4xl">
            {active.description}
          </p>

          {/* 4 Pillars of this Division */}
          <div className="mb-8">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Curricular Highlights & Teaching Methodology
            </h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {active.curriculumFramework.map((item, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <h5 className="font-bold text-xs text-[#0f2747] mb-1">{item.title}</h5>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Subjects Grid */}
          <div className="pt-6 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Subjects of Instruction
            </h4>
            <div className="flex flex-wrap gap-2">
              {active.subjects.map((sub, sIdx) => (
                <span key={sIdx} className="bg-slate-100 text-slate-800 text-xs px-3 py-1.5 rounded font-medium border border-slate-200/80">
                  {sub}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Academic Calendar & Assessment Pattern */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 text-[#0f2747] font-bold text-base mb-3">
              <Calendar className="w-5 h-5 text-amber-700" />
              <h3>Academic Terms Structure</h3>
            </div>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2 border-b border-slate-100 pb-2">
                <strong className="text-slate-800 w-24 flex-shrink-0">Term 1:</strong>
                <span>June to September &mdash; Foundational conceptual modules & Mid-term assessments.</span>
              </li>
              <li className="flex items-start gap-2 border-b border-slate-100 pb-2">
                <strong className="text-slate-800 w-24 flex-shrink-0">Term 2:</strong>
                <span>October to December &mdash; Half-yearly examinations, project reviews, and sports week.</span>
              </li>
              <li className="flex items-start gap-2">
                <strong className="text-slate-800 w-24 flex-shrink-0">Term 3:</strong>
                <span>January to April &mdash; Annual athletics, revisions, and year-end examinations.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 text-[#0f2747] font-bold text-base mb-3">
              <Award className="w-5 h-5 text-amber-700" />
              <h3>Evaluation & Continuous Assessment</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              We employ a stress-free, continuous, and comprehensive evaluation system. Student progress is reviewed through regular class interactions, reading assessments, diagnostic worksheets, and practical assignments.
            </p>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 font-medium">
              Regular Parent-Teacher Meetings (PTMs) are held each term to ensure close parent-school collaboration.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AcademicsPage;
