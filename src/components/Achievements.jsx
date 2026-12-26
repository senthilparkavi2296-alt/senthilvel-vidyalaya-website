import React from 'react';
import { Award, Users, BookOpenCheck, ShieldCheck } from 'lucide-react';

const Achievements = () => {
  const stats = [
    { label: 'Grade Levels', value: 'LKG - 8th', description: 'Early childhood through middle school', icon: <BookOpenCheck className="h-6 w-6 text-amber-300" /> },
    { label: 'Individual Focus', value: '100%', description: 'Dedicated personal attention', icon: <Users className="h-6 w-6 text-amber-300" /> },
    { label: 'Safe & Secure', value: 'CCTV', description: 'Continuous campus vigilance', icon: <ShieldCheck className="h-6 w-6 text-amber-300" /> },
    { label: 'Tamil & English', value: 'Bilingual', description: 'Fluency & moral values foundation', icon: <Award className="h-6 w-6 text-amber-300" /> },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-wider">Our Educational Standards</span>
          <h2 className="text-3xl font-extrabold mt-2 mb-3">Empowering Every Young Student</h2>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center mx-auto mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 mb-1">{stat.value}</div>
              <div className="text-white font-bold text-sm mb-1">{stat.label}</div>
              <div className="text-xs text-blue-200">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
