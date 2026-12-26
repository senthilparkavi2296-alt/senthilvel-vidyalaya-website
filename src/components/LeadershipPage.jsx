import React from 'react';
import { 
  Award, Target, Compass, BookOpen, CheckCircle2, 
  Users, Shield, HeartHandshake, PhoneCall, ArrowRight, UserCheck 
} from 'lucide-react';

const LeadershipPage = ({ setCurrentPage }) => {
  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#002b66] via-[#003b8a] to-[#002b66] text-white py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-white/10 px-3 py-1 rounded">
                School Leadership
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 text-white">
                Message from Leadership & Principal's Desk
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Guiding our children toward scholastic excellence, ethical courage, and empathetic character.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-400">Home</button>
              <span>/</span>
              <button onClick={() => setCurrentPage('about')} className="hover:text-amber-400">About Us</button>
              <span>/</span>
              <span className="text-amber-400 font-bold">Leadership Desk</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        
        {/* Main Leadership Message */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Visual Portrait Card */}
            <div className="lg:col-span-5 bg-[#002b66] text-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="w-20 h-20 rounded-full bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 mb-6">
                  <UserCheck className="w-10 h-10" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-amber-300 block mb-2">
                  Head of Institution
                </span>
                <h2 className="text-2xl font-black leading-snug">
                  "Educating with Heart, Leading with Purpose."
                </h2>
                <div className="w-16 h-1 bg-amber-400 my-4"></div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "Every child who enters Senthilvel Vidyalaya is entrusted into our care. Our paramount responsibility is ensuring they grow in knowledge, self-assurance, physical vigor, and genuine goodwill toward all."
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-blue-900/80">
                <p className="text-sm font-bold text-amber-300">Office of the Management & Principal</p>
                <p className="text-xs text-slate-400">Senthilvel Vidyalaya &bull; Pakkudi, Pudukkottai</p>
              </div>
            </div>

            {/* In-depth Address */}
            <div className="lg:col-span-7 p-8 sm:p-10 space-y-5 text-sm text-slate-700 leading-relaxed">
              <h3 className="text-xl font-black text-[#002b66]">
                Dear Parents, Guardians, and Students,
              </h3>
              <p>
                It is with immense joy and profound responsibility that we welcome you to <strong>Senthilvel Vidyalaya</strong>. Our school was founded with an unshakeable commitment: to provide children in Pakkudi and rural Pudukkottai access to foundational education of unmatched quality, combining contemporary pedagogy with timeless moral values.
              </p>
              <p>
                From <strong>Lower Kindergarten (LKG) through 8th Standard</strong>, our classrooms are vibrant discovery hubs. We recognize that early childhood and primary schooling represent the critical formative period of human life. Here, attitudes are shaped, curiosity is ignited, and the habits of a lifetime are formed.
              </p>
              <p>
                We do not evaluate education merely by report cards, but by the empathy our students exhibit, their courage to inquire, their respect for teachers and peers, and their joy in mastering new concepts. Our passionate team of teachers ensures individual mentorship so that no child is left behind.
              </p>
              <p>
                We warmly invite you to partner with us as we guide the next generation of confident, cultured, and compassionate young leaders.
              </p>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
                <div>
                  <p className="font-extrabold text-[#002b66]">The Principal & Managing Committee</p>
                  <p className="text-xs text-slate-500">Senthilvel Vidyalaya, Pakkudi, Pudukkottai</p>
                </div>
                <button
                  onClick={() => setCurrentPage('register')}
                  className="bg-[#e11d48] hover:bg-[#be123c] text-white font-bold text-xs px-5 py-2.5 rounded transition-colors uppercase tracking-wider"
                >
                  Apply for Admission
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Leadership Directives */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-xl shadow-sm border-t-4 border-[#002b66] border-x border-b border-slate-200">
            <h4 className="text-base font-black text-slate-900 mb-2">Safe & Caring Haven</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              An atmosphere of affection, zero tolerance for intimidation, vigilant campus security, and attentive pastoral care for every child from LKG upwards.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm border-t-4 border-amber-500 border-x border-b border-slate-200">
            <h4 className="text-base font-black text-slate-900 mb-2">Excellence in English & Basics</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Equipping every student with effortless fluency in English speech, writing, reading comprehension, and conceptual mathematics.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow-sm border-t-4 border-[#e11d48] border-x border-b border-slate-200">
            <h4 className="text-base font-black text-slate-900 mb-2">Ethics & Character Building</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Rooting academic learning in truthfulness, humility, respect for elders, environmental consciousness, and community service.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeadershipPage;
