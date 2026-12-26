import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall, Sparkles } from 'lucide-react';

const SLIDES = [
  {
    id: 0,
    image: '/images/senthilvel-vidyalaya-campus.jpg',
    alt: 'Senthilvel Vidyalaya Main Campus Building & Playground',
    badge: 'WELCOME TO SENTHILVEL VIDYALAYA',
    headline: 'Learning Today, Leading Tomorrow',
    subheadline: 'Building Knowledge, Character and Confidence',
    caption: 'Pakkudi Campus & Playground • Classes L.K.G to 8th Standard',
    textAnim: 'animate-hero-slide-up',
    kenBurns: 'scale-100 animate-ken-burns-1',
  },
  {
    id: 1,
    image: '/images/gallery/gallery-1.jpg',
    alt: 'Senthilvel Vidyalaya award winners with certificates and trophies',
    badge: 'WELCOME TO SENTHILVEL VIDYALAYA',
    headline: 'Learning Today, Leading Tomorrow',
    subheadline: 'Building Knowledge, Character and Confidence',
    caption: 'Academic Excellence • Celebrating Student Achievements',
    textAnim: 'animate-hero-slide-right',
    kenBurns: 'scale-105 animate-ken-burns-2',
  },
  {
    id: 3,
    image: '/images/gallery/gallery-20.jpg',
    alt: 'Students sprinting on the athletics track during Sports Day',
    badge: 'WELCOME TO SENTHILVEL VIDYALAYA',
    headline: 'Learning Today, Leading Tomorrow',
    subheadline: 'Building Knowledge, Character and Confidence',
    caption: 'Sports Day & Athletics • Physical Fitness & Team Spirit',
    textAnim: 'animate-hero-slide-up',
    kenBurns: 'scale-105 animate-ken-burns-2',
  },
  {
    id: 4,
    image: '/images/gallery/gallery-21.jpg',
    alt: 'Inter-school competition winners with staff',
    badge: 'WELCOME TO SENTHILVEL VIDYALAYA',
    headline: 'Learning Today, Leading Tomorrow',
    subheadline: 'Building Knowledge, Character and Confidence',
    caption: 'Inter-School Competitions • Leadership & Confidence',
    textAnim: 'animate-hero-slide-right',
    kenBurns: 'scale-100 animate-ken-burns-1',
  },
];

const HeroBanner = ({ setCurrentPage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-advance every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Smooth parallax scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setParallaxY(window.scrollY * 0.25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const active = SLIDES[currentSlide];

  return (
    <section className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] overflow-hidden bg-[#0369a1] font-sans flex items-center">
      {/* Inline keyframe animations for Ken Burns & independent text entrances */}
      <style>{`
        @keyframes kenBurns1 {
          0% { transform: scale(1.0) translate(0%, 0%); }
          100% { transform: scale(1.12) translate(-1.5%, -1%); }
        }
        @keyframes kenBurns2 {
          0% { transform: scale(1.1) translate(-1%, 0%); }
          100% { transform: scale(1.0) translate(1%, -1%); }
        }
        @keyframes heroSlideUp {
          0% { opacity: 0; transform: translateY(28px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroSlideRight {
          0% { opacity: 0; transform: translateX(-28px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes heroFadeScale {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-ken-burns-1 {
          animation: kenBurns1 9s ease-out forwards;
        }
        .animate-ken-burns-2 {
          animation: kenBurns2 9s ease-out forwards;
        }
        .animate-hero-slide-up {
          animation: heroSlideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-hero-slide-right {
          animation: heroSlideRight 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-hero-fade-scale {
          animation: heroFadeScale 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Background Image Slider with Crossfade, Ken Burns Zoom & Parallax */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: `translateY(${parallaxY}px)` }}
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover object-center ${
                  isActive ? slide.kenBurns : ''
                }`}
              />
            </div>
          );
        })}

        {/* Royal Navy Blue Gradient Overlays for readability & elegance */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#142B4A]/92 via-[#142B4A]/70 to-[#142B4A]/35"></div>
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#142B4A]/85 via-transparent to-[#142B4A]/35"></div>
      </div>

      {/* Foreground Content (Animates independently per slide) */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20">
        <div
          key={`text-${currentSlide}`}
          className={`max-w-3xl space-y-6 ${active.textAnim}`}
        >
          {/* Welcome Badge (Soft Gold accent) */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#E5B85C] text-[#142B4A] text-xs font-black tracking-widest uppercase shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#142B4A]" />
            <span>{active.badge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] drop-shadow-md">
            &ldquo;{active.headline}&rdquo;
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-2xl font-bold text-[#E5B85C] tracking-wide drop-shadow">
            &ldquo;{active.subheadline}&rdquo;
          </p>

          {/* Slide Context Caption */}
          <p className="text-xs sm:text-sm text-slate-200 font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-sm inline-block px-4 py-1.5 rounded-lg border border-white/20">
            {active.caption}
          </p>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => setCurrentPage('about')}
              className="bg-[#087E8B] hover:bg-[#066773] text-white font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 text-xs uppercase tracking-wider"
            >
              <span>Discover Our School</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage('register')}
              className="bg-white hover:bg-[#F3F6FA] text-[#142B4A] font-bold px-8 py-4 rounded-full border-2 border-[#142B4A] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-lg"
            >
              <span>Admission Enquiry</span>
              <PhoneCall className="w-4 h-4 text-[#087E8B]" />
            </button>
          </div>
        </div>
      </div>

      {/* Previous / Next Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/15 hover:bg-[#087E8B] text-white backdrop-blur-md border border-white/30 items-center justify-center transition-all shadow-lg"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/15 hover:bg-[#087E8B] text-white backdrop-blur-md border border-white/30 items-center justify-center transition-all shadow-lg"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Slider Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-[#142B4A]/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all rounded-full ${
              idx === currentSlide
                ? 'w-8 h-2.5 bg-[#E5B85C]'
                : 'w-2.5 h-2.5 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;
