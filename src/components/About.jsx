import React from 'react';
import { Target, Lightbulb, Compass, Award, CheckCircle2 } from 'lucide-react';

const About = () => {
  const highlights = [
    'Activity-oriented and joyful foundational learning',
    'High standard English communication & bilingual proficiency',
    'Stress-free & discipline-oriented learning atmosphere',
    'Dedicated, qualified, and affectionate teachers',
    'Special emphasis on Tamil language, culture, and ethics',
    'Safe and supportive environment for every child'
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full">
            About Our School
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4">
            Committed to Quality Education in Pakkudi, Pudukkottai
          </h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            <strong className="text-slate-800">Senthilvel Vidyalaya</strong> is established to provide well-rounded, high-quality primary and middle school education from <strong>LKG up to 8th Standard</strong>. We believe every child is naturally gifted and our mission is to bring out their highest potential with kindness, care, and modern teaching methodologies.
          </p>
        </div>

        {/* 3 Main Pillars (Mission, Vision, Philosophy) */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-900 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-blue-800" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To build strong academic basics in math, languages, and sciences while fostering self-confidence, moral integrity, physical health, and curiosity in children from early childhood through Class 8.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-blue-800 flex items-center gap-1">
              <span>Future-Ready Foundations</span> &rarr;
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center mb-6">
                <Lightbulb className="h-7 w-7 text-amber-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To be Pudukkottai district’s respected institution that blends traditional values and respect with forward-looking 21st-century experiential learning skills.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-amber-700 flex items-center gap-1">
              <span>Excellence with Empathy</span> &rarr;
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center mb-6">
                <Compass className="h-7 w-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Core Values</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Discipline, truthfulness, teamwork, empathy, and persistent curiosity. We prepare each learner not merely for exams, but for a fulfilling life journey.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-emerald-800 flex items-center gap-1">
              <span>Value-Based Guidance</span> &rarr;
            </div>
          </div>

        </div>

        {/* Why Senthilvel Vidyalaya Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
                Why Parents Choose Us
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mt-2 mb-4 leading-snug">
                Nurturing Every Child's Individual Strength
              </h3>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
                At Senthilvel Vidyalaya, Pakkudi, our small student-to-teacher ratio allows our educators to identify every student's learning pace, helping them grow academically and creatively.
              </p>
              <div className="inline-flex items-center gap-2 bg-amber-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm">
                <Award className="w-4 h-4" />
                <span>Admissions open for LKG - 8th</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-blue-50 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
