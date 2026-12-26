import React from 'react';
import { Baby, BookOpen, Layers, Check } from 'lucide-react';

const Academics = () => {
  const sections = [
    {
      title: 'Kindergarten Wing',
      classes: 'LKG & UKG',
      age: 'Ages 3 - 5 Years',
      icon: <Baby className="w-7 h-7 text-white" />,
      color: 'from-amber-500 to-orange-500',
      badgeBg: 'bg-amber-100 text-amber-800',
      description: 'A playful and nurturing early childhood environment where kids develop early phonics, numeracy, fine motor skills, and social etiquette through games and hands-on activities.',
      features: [
        'Phonics, rhyme & storytelling',
        'Montessori-inspired sensory toys',
        'Coloring, drawing & craftwork',
        'Habit building & basic manners',
        'Clean, safe & child-friendly classrooms'
      ]
    },
    {
      title: 'Primary School',
      classes: 'Classes 1st to 5th',
      age: 'Ages 6 - 10 Years',
      icon: <BookOpen className="w-7 h-7 text-white" />,
      color: 'from-blue-600 to-indigo-600',
      badgeBg: 'bg-blue-100 text-blue-800',
      description: 'Strengthening fundamental competencies in English, Tamil, Mathematics, Environmental Studies (EVS), and basic computer awareness with experiential learning.',
      features: [
        'Strong fluency in English & Tamil',
        'Mathematical concept clarity & mental math',
        'Science experiments & environmental awareness',
        'Introductory Computer Science & IT skills',
        'Regular art, music, yoga & physical education'
      ]
    },
    {
      title: 'Middle School',
      classes: 'Classes 6th to 8th',
      age: 'Ages 11 - 13 Years',
      icon: <Layers className="w-7 h-7 text-white" />,
      color: 'from-teal-600 to-emerald-600',
      badgeBg: 'bg-teal-100 text-teal-800',
      description: 'Fostering deeper conceptual grasp, independent research, analytical reasoning, and competitive readiness in science, mathematics, and social studies.',
      features: [
        'Physics, Chemistry & Biology basics',
        'Advanced Mathematics & logical problem solving',
        'Social Sciences, Geography & History',
        'Debating, public speaking & essay competitions',
        'Sports training, leadership & club activities'
      ]
    }
  ];

  return (
    <section id="academics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full">
            Our Academic Structure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4">
            Classes Offered: LKG to 8th Standard
          </h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-slate-600">
            A carefully sequenced curriculum catering specifically to each developmental milestone of your child’s educational journey.
          </p>
        </div>

        {/* 3 Academic Divisions */}
        <div className="grid lg:grid-cols-3 gap-8">
          {sections.map((sec, idx) => (
            <div
              key={idx}
              className="bg-slate-50/70 rounded-3xl p-8 border border-slate-200/80 hover:border-blue-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Icon + Grades Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${sec.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    {sec.icon}
                  </div>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${sec.badgeBg}`}>
                    {sec.classes}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-1">{sec.title}</h3>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                  {sec.age}
                </p>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {sec.description}
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-6 pt-4 border-t border-slate-200">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Key Highlights:</p>
                  {sec.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                      <div className="mt-0.5 w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-emerald-700" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admission CTA */}
              <div className="pt-4 border-t border-slate-200">
                <a
                  href="#admissions"
                  className="w-full inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider text-blue-800 bg-white hover:bg-blue-900 hover:text-white py-3 rounded-xl border border-blue-200 transition-colors"
                >
                  Enquire for {sec.classes}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Holistic Co-curricular block */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-6 sm:p-8 border border-blue-100 text-center">
          <h4 className="text-lg font-bold text-slate-800 mb-2">
            Integrated Co-Curricular & Physical Training
          </h4>
          <p className="text-sm text-slate-600 max-w-3xl mx-auto">
            Beyond text books, every student from LKG to 8th participates in sports (Cricket, Kho-Kho, Athletics), Yoga, Drawing, Thirukkural recitation, Moral Education, and Computer basics.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Academics;
