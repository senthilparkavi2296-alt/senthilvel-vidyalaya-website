import React from 'react';

const Gallery = () => {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Interactive Classroom Learning',
      category: 'Academic Care'
    },
    {
      src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Curious Readers in Library',
      category: 'Reading & Literacy'
    },
    {
      src: 'https://images.unsplash.com/photo-1526976663112-00d165609653?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Sports Day & Outdoor Games',
      category: 'Physical Fitness'
    },
    {
      src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Kindergarten Activity Time',
      category: 'Early Years (LKG & UKG)'
    },
    {
      src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Science Experiments & Demonstrations',
      category: 'Science & Discovery'
    },
    {
      src: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Annual Day & Cultural Celebrations',
      category: 'Tradition & Talents'
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full">
            Campus Moments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4">
            Life at Senthilvel Vidyalaya
          </h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-slate-600">
            A glimpse into everyday smiles, disciplined study, fun activities, and festive celebrations of our children.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-md border border-slate-100 aspect-[4/3] bg-slate-100"
            >
              <img
                src={img.src}
                alt={img.title}
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">{img.category}</span>
                <p className="text-white font-bold text-base">{img.title}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
