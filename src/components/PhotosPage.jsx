import React, { useState } from 'react';
import { Camera, Filter, ZoomIn, Info } from 'lucide-react';

const PhotosPage = ({ photos, setCurrentPage }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const categories = ['All', 'Academic Care', 'Early Years (LKG & UKG)', 'Reading & Literacy', 'Physical Fitness', 'Science & Discovery', 'Tradition & Talents'];

  const filteredPhotos = selectedCategory === 'All'
    ? photos
    : photos.filter(p => p.category === selectedCategory);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 font-semibold text-xs mb-3">
            <Camera className="w-4 h-4 text-blue-700" />
            <span>School Photo Gallery</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Moments at Senthilvel Vidyalaya
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Explore daily activities, classroom projects, cultural festivals, and sporting achievements at our Pakkudi campus.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-900 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 group flex flex-col sv-hover-card"
            >
              <div className="relative aspect-[4/3] bg-slate-100 sv-hover-media">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover sv-hover-img"
                  loading="lazy"
                />
                <button
                  onClick={() => setActivePhoto(photo)}
                  className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                  aria-label="View photo details"
                >
                  <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 sv-hover-icon">
                    <ZoomIn className="w-4 h-4" /> Click to View
                  </span>
                </button>
                <span className="absolute top-3 left-3 bg-blue-950/80 backdrop-blur-md text-amber-300 text-xs px-2.5 py-1 rounded-md font-semibold">
                  {photo.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">{photo.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {photo.description || 'Senthilvel Vidyalaya campus event & student activity.'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <Info className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="text-slate-600 font-semibold">No photos found in this category.</p>
          </div>
        )}

        {/* Modal for viewing photo in detail */}
        {activePhoto && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in fade-in duration-200">
              <div className="relative aspect-[16/10] bg-slate-900">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={() => setActivePhoto(null)}
                  className="absolute top-4 right-4 bg-slate-950/70 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-900 text-lg font-bold"
                >
                  &times;
                </button>
              </div>
              <div className="p-6">
                <span className="inline-block text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md mb-2">
                  {activePhoto.category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{activePhoto.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {activePhoto.description || 'Senthilvel Vidyalaya educational and extra-curricular highlights.'}
                </p>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setActivePhoto(null);
                      setCurrentPage('register');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-900 text-white text-sm font-semibold hover:bg-blue-800"
                  >
                    Apply for Admission
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PhotosPage;
