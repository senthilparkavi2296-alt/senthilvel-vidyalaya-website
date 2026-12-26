import React from 'react';
import { 
  Award, Target, Compass, BookOpen, CheckCircle2, 
  Users, Shield, HeartHandshake, FileText, ChevronRight 
} from 'lucide-react';

const AboutPage = ({ setCurrentPage }) => {
  const milestones = [
    { year: 'Vision', title: 'Foundational Inception', desc: 'Conceived to bring quality, high-standard English-medium primary and middle schooling to Pakkudi and rural Pudukkottai.' },
    { year: 'Curriculum', title: 'LKG to 8th Standard', desc: 'Progressive educational framework designed to build cognitive fluency, phonics, mathematics, and critical thinking.' },
    { year: 'Campus', title: 'Modern Facilities', desc: 'Expansion of digital classrooms, well-stocked library, dedicated playground, and clean sanitized campus.' },
    { year: 'Commitment', title: 'Character & Values', desc: 'Instilling ethical character, environmental responsibility, and social etiquette in every enrolled student.' }
  ];

  const coreValues = [
    { title: 'Academic Rigor', desc: 'Solid foundation in mathematics, science, language arts, and logical reasoning.' },
    { title: 'Discipline & Character', desc: 'Fostering respect, integrity, self-discipline, and compassion in all student interactions.' },
    { title: 'Individual Mentorship', desc: 'Small student-teacher ratios ensuring every child receives personalized academic guidance.' },
    { title: 'Holistic Growth', desc: 'Balanced emphasis on sports, cultural arts, elocution, yoga, and physical education.' }
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans pb-16">
      {/* Page Header Banner */}
      <div className="bg-[#0f2747] text-white py-14 border-b-2 border-[#d99918]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded">
                Institutional Profile
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 text-white">
                About Senthilvel Vidyalaya
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                A recognized co-educational institution committed to academic excellence, moral fortitude, and holistic development in Pakkudi, Pudukkottai.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-300">Home</button>
              <span>/</span>
              <span className="text-amber-300 font-bold">About Us</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        
        {/* Leadership Message Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-0">
            <div className="lg:col-span-5 bg-[#0f2747] text-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block mb-2">
                  Leadership Desk
                </span>
                <h2 className="text-2xl font-bold leading-snug">
                  "Education is the most powerful catalyst to transform lives and communities."
                </h2>
                <div className="w-16 h-1 bg-[#d99918] my-4"></div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  At Senthilvel Vidyalaya, we view each child as a unique reservoir of talent. Our dedicated teaching staff, structured curriculum, and compassionate campus atmosphere work harmoniously to shape responsible future citizens.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-700">
                <p className="text-sm font-bold text-slate-100">Office of the Management & Principal</p>
                <p className="text-xs text-slate-400">Senthilvel Vidyalaya &bull; Pakkudi, Pudukkottai</p>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 space-y-5 text-sm text-slate-700 leading-relaxed">
              <h3 className="text-xl font-bold text-[#0f2747]">
                Welcome to Senthilvel Vidyalaya
              </h3>
              <p>
                Established with a vision to provide accessible, high-standard school education to the families of Pakkudi and neighboring Pudukkottai communities, <strong>Senthilvel Vidyalaya</strong> offers comprehensive educational programs from <strong>Lower Kindergarten (LKG) through 8th Standard</strong>.
              </p>
              <p>
                Our pedagogy strikes a deliberate balance between academic depth, character education, and physical well-being. We maintain rigorous standards in English communication, mathematical reasoning, scientific inquiry, and social awareness while cultivating humility, integrity, and civic responsibility.
              </p>
              <p>
                With state-of-the-art learning facilities, modern audiovisual aids, lush sports grounds, and well-organized school transport services, our school provides a nurturing haven where every student thrives.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => setCurrentPage('register')}
                  className="bg-[#0f2747] hover:bg-[#16355c] text-white font-semibold text-xs px-5 py-2.5 rounded transition-colors"
                >
                  Apply for Admission
                </button>
                <button
                  onClick={() => setCurrentPage('academics')}
                  className="bg-slate-100 hover:bg-slate-200 text-[#0f2747] font-semibold text-xs px-5 py-2.5 rounded transition-colors"
                >
                  View Academic Curriculum
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Vision, Mission, Motto */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-xl shadow-sm border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Our Mission</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              To provide an enriching and inclusive educational environment that empowers young learners with deep conceptual knowledge, critical thinking skills, ethical clarity, and global competencies from early childhood through middle school.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-amber-800 flex items-center justify-center mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Our Vision</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              To be the benchmark institution of educational distinction in Pudukkottai district, acclaimed for scholastic excellence, value-driven leadership, and the holistic development of every student under our care.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Our Motto</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>"Educate, Enlighten, Empower"</strong> &mdash; Guiding every child from ignorance to wisdom, instilling an enduring love for knowledge, self-reliance, and societal service.
            </p>
          </div>
        </div>

        {/* Core Institutional Values */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Cornerstones</span>
            <h3 className="text-2xl font-bold text-[#0f2747] mt-1">Our Core Institutional Pillars</h3>
            <div className="w-16 h-1 bg-[#d99918] mx-auto mt-2"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="p-5 rounded-lg bg-slate-50 border border-slate-100">
                <div className="w-7 h-7 rounded-full bg-[#0f2747] text-amber-300 font-bold text-xs flex items-center justify-center mb-3">
                  0{idx + 1}
                </div>
                <h4 className="font-bold text-xs text-slate-900 mb-1">{val.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
