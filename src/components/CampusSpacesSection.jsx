import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CAMPUS_SPACES = [
  {
    id: 1,
    name: 'Main School Building & Grounds',
    desc: 'Spacious, well-ventilated academic block with a serene open campus in Pakkudi.',
    image: '/images/senthilvel-vidyalaya-campus.jpg',
  },
  {
    id: 3,
    name: 'Sports & Athletics Ground',
    desc: 'Expansive outdoor grounds for track sprints, Kho-Kho, agility games, and physical fitness.',
    image: '/images/gallery/gallery-20.jpg',
  },
  {
    id: 4,
    name: 'Outdoor Play & Activity Field',
    desc: 'Safe, open play area for hula hoop races, team drills, and joyful outdoor learning.',
    image: '/images/gallery/gallery-19.jpg',
  },
  {
    id: 5,
    name: 'Campus Transport & Bus Bay',
    desc: 'Dedicated school bus bay connecting Pakkudi, Alangudi, and Pudukkottai surrounding areas.',
    image: '/images/gallery/gallery-1.jpg',
  },
  {
    id: 6,
    name: 'Interactive Classroom Spaces',
    desc: 'Bright, welcoming classrooms where students participate in creative competitions and lessons.',
    image: '/images/gallery/gallery-17.jpg',
  },
];

const CampusSpacesSection = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth automatic horizontal scrolling that pauses on hover
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      if (isPaused) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 4) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 340, behavior: 'smooth' });
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [isPaused]);

  const scrollByCard = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white font-sans border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header + Manual Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal-on-scroll">
          <div>
            <span className="text-xs font-black tracking-widest text-[#087E8B] uppercase bg-[#F3F6FA] px-3.5 py-1.5 rounded-full border border-slate-200">
              School Facilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B4A] tracking-tight mt-3">
              Campus Spaces
            </h2>
            <div className="w-16 h-1 bg-[#E5B85C] mt-2 rounded-full"></div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll campus spaces left"
              className="w-10 h-10 rounded-full bg-[#F3F6FA] hover:bg-[#087E8B] text-[#142B4A] hover:text-white border border-slate-200 flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              aria-label="Scroll campus spaces right"
              className="w-10 h-10 rounded-full bg-[#F3F6FA] hover:bg-[#087E8B] text-[#142B4A] hover:text-white border border-slate-200 flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CAMPUS_SPACES.map((space) => (
            <div
              key={space.id}
              className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] snap-start bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sv-hover-card"
            >
              <div className="h-52 sm:h-56 bg-[#F3F6FA] sv-hover-media">
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-full object-cover sv-hover-img"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#142B4A] mb-1.5">
                  {space.name}
                </h3>
                <p className="text-xs text-[#263746] leading-relaxed">
                  {space.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CampusSpacesSection;
