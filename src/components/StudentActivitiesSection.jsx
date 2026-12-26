import React, { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';

const ACTIVITIES = [
  {
    id: 1,
    category: 'Sports & Athletics',
    title: 'Annual Sports Day Sprint Race',
    desc: 'Students sprinting on the athletics track during Sports Day.',
    image: '/images/gallery/gallery-20.jpg',
  },
  {
    id: 2,
    category: 'Achievements & Awards',
    title: 'Certificate & Trophy Winners',
    desc: 'Students and teachers celebrating academic and competition awards on campus.',
    image: '/images/gallery/gallery-18.jpg',
  },
  {
    id: 3,
    category: 'Fancy Dress Competition',
    title: 'Creative Costumes & Showcase',
    desc: 'Students presenting creative costumes including Future Doctor, Robot, and Village Leader.',
    image: '/images/gallery/gallery-15.jpg',
  },
  {
    id: 4,
    category: 'Student Life',
    title: 'Classical Dance & Cultural Event',
    desc: 'Student performing traditional dance during school cultural celebrations.',
    image: '/images/gallery/gallery-22.jpg',
  },
  {
    id: 5,
    category: 'Sports & Athletics',
    title: 'Hula Hoop & Agility Race',
    desc: 'Students participating in outdoor sports and agility games on the field.',
    image: '/images/gallery/gallery-19.jpg',
  },
  {
    id: 6,
    category: 'Fancy Dress Competition',
    title: 'Kindergarten Fancy Dress Lineup',
    desc: 'Kindergarten students dressed as community helpers, heroes, and traditional characters.',
    image: '/images/gallery/gallery-17.jpg',
  },
];

const StudentActivitiesSection = () => {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section className="py-20 bg-[#F3F6FA] font-sans border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <span className="text-xs font-black tracking-widest text-[#087E8B] uppercase bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            Co-Curricular & Events
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#142B4A] tracking-tight mt-3 mb-3">
            Student Activities
          </h2>
          <div className="w-16 h-1 bg-[#E5B85C] mx-auto mb-4 rounded-full"></div>
          <p className="text-sm sm:text-base text-[#263746]">
            Balanced holistic growth through sports, cultural celebrations, science exhibitions, and collaborative classroom experiences.
          </p>
        </div>

        {/* Image Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACTIVITIES.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setLightboxItem(item);
              }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden cursor-pointer group flex flex-col reveal-on-scroll sv-hover-card"
            >
              <div className="relative aspect-[4/3] bg-slate-100 sv-hover-media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover sv-hover-img"
                  loading="lazy"
                />
                {/* Category Label */}
                <span className="absolute top-3 left-3 bg-[#142B4A]/90 backdrop-blur-sm text-[#E5B85C] text-[11px] px-3 py-1 rounded-full font-bold">
                  {item.category}
                </span>

                {/* Small Zoom / Search Icon */}
                <span
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#142B4A] shadow-md flex items-center justify-center sv-hover-icon"
                  aria-hidden="true"
                >
                  <ZoomIn className="w-4 h-4 text-[#087E8B]" />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#142B4A] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#263746] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#142B4A]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#142B4A]/80 hover:bg-[#087E8B] text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-slate-900 max-h-[70vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full max-h-[70vh] object-contain"
              />
            </div>
            <div className="p-5 bg-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#087E8B]">
                {lightboxItem.category}
              </span>
              <h3 className="text-lg font-black text-[#142B4A] mt-0.5">
                {lightboxItem.title}
              </h3>
              <p className="text-xs text-[#263746] mt-1">
                {lightboxItem.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default StudentActivitiesSection;
