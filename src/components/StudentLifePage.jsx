import React from 'react';
import { 
  Sparkles, Award, Trophy, Heart, Users, 
  Dumbbell, Music, Palette, CheckCircle2, ChevronRight 
} from 'lucide-react';

const StudentLifePage = ({ setCurrentPage }) => {
  const clubs = [
    {
      title: 'Literary & Elocution Circle',
      desc: 'Developing confident public speaking, English poetry recitation, debates, and creative storytelling.',
      icon: <Award className="w-6 h-6 text-[#002b66]" />
    },
    {
      title: 'Science & Discovery Club',
      desc: 'Hands-on practical models, basic physics and biology demonstrations, nature observation, and curiosity projects.',
      icon: <Sparkles className="w-6 h-6 text-amber-500" />
    },
    {
      title: 'Art, Drawing & Craft Workshop',
      desc: 'Expressive watercoloring, pencil sketching, paper origami, and cultural festival craft designs.',
      icon: <Palette className="w-6 h-6 text-[#e11d48]" />
    },
    {
      title: 'Yoga, Karate & Fitness Coaching',
      desc: 'Morning breathing exercises (pranayama), posture training, basic martial self-defense, and stamina building.',
      icon: <Dumbbell className="w-6 h-6 text-emerald-600" />
    },
    {
      title: 'Sports & Team Athletics',
      desc: 'Active training in Kho-Kho, Volleyball, running sprints, shuttle badminton, and intra-school tournaments.',
      icon: <Trophy className="w-6 h-6 text-amber-600" />
    },
    {
      title: 'Eco & Environmental Guardians',
      desc: 'Tree planting around campus grounds, waste segregation awareness, and water conservation practices.',
      icon: <Heart className="w-6 h-6 text-emerald-700" />
    }
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#002b66] via-[#003b8a] to-[#002b66] text-white py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-white/10 px-3 py-1 rounded">
                Beyond Textbooks
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 text-white">
                Student Life, Sports & Activities
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Nurturing balanced character, artistic expression, and healthy sportsmanship at Senthilvel Vidyalaya.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-400">Home</button>
              <span>/</span>
              <span className="text-amber-400 font-bold">Student Life</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        
        {/* Intro Banner */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-[#002b66]">
              A Vibrant, Joyful Campus Experience Every Day
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              At Senthilvel Vidyalaya, education extends far beyond textbooks. We believe that games, music, arts, public speaking, and team activities are essential for a child's complete psychological and physical flourishing.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('photos')}
            className="bg-[#002b66] hover:bg-[#001d45] text-white font-black text-xs px-6 py-3 rounded shadow uppercase tracking-wider flex-shrink-0"
          >
            View Campus Gallery
          </button>
        </div>

        {/* 6 Co-Curricular Clubs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((c, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-[#002b66] flex flex-col justify-between sv-hover-card">
              <div>
                <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 sv-hover-icon">
                  {c.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{c.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Annual Celebrations Highlights */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-[#002b66] mb-4 pb-2 border-b">
            Annual Celebrations & Events
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-700">
            <div className="p-4 rounded-lg bg-slate-50 border">
              <strong className="block text-slate-900 font-bold mb-1">Annual Sports Meet</strong>
              <p className="text-slate-600">Track races, obstacle drills, relay games, and medal ceremonies on the school grounds.</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border">
              <strong className="block text-slate-900 font-bold mb-1">Annual Cultural Day</strong>
              <p className="text-slate-600">Folk dance performances, theatrical plays, music, and student talent showcases.</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border">
              <strong className="block text-slate-900 font-bold mb-1">National Celebrations</strong>
              <p className="text-slate-600">Independence Day, Republic Day, and Children’s Day observed with solemn pride and joy.</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border">
              <strong className="block text-slate-900 font-bold mb-1">Science & Art Exhibition</strong>
              <p className="text-slate-600">Student model displays, innovative craft projects, and parent interaction open days.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentLifePage;
