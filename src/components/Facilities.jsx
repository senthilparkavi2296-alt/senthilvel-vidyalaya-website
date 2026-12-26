import React from 'react';
import { Monitor, BookOpenCheck, Bus, ShieldCheck, Dumbbell, Sparkles } from 'lucide-react';

const Facilities = () => {
  const facilityList = [
    {
      icon: <Monitor className="w-6 h-6 text-blue-600" />,
      title: 'Smart & Digital Classrooms',
      description: 'Equipped with audio-visual aids and multimedia content to make tough concepts visual and interesting.'
    },
    {
      icon: <BookOpenCheck className="w-6 h-6 text-amber-600" />,
      title: 'Rich Library & Reading Corner',
      description: 'Extensive collection of children’s storybooks, general knowledge encyclopedias, and reference manuals.'
    },
    {
      icon: <Dumbbell className="w-6 h-6 text-emerald-600" />,
      title: 'Playground & Sports Coaching',
      description: 'Spacious outdoor play area for athletics, yoga, team games, and physical conditioning under sports trainers.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
      title: 'Safe & Secure Campus',
      description: 'CCTV monitored premises, strict visitor policies, clean RO drinking water, and hygienic washroom facilities.'
    },
    {
      icon: <Bus className="w-6 h-6 text-orange-600" />,
      title: 'Safe School Transport',
      description: 'Reliable school van & bus coverage connecting Pakkudi and nearby residential villages across Pudukkottai.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-purple-600" />,
      title: 'Activity & Art Studios',
      description: 'Special rooms dedicated to creative crafts, music, dance, elocution, and hands-on science experiments.'
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full">
            Modern Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4">
            Facilities Designed for All-Round Growth
          </h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-slate-600">
            A serene, pollution-free, and well-equipped campus environment at Pakkudi, Pudukkottai that allows children to learn, play, and blossom safely.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilityList.map((item, index) => (
            <div
              key={index}
              className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-md border border-slate-100 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Facilities;
