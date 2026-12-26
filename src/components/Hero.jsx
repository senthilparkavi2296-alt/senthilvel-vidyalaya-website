import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Award, HeartHandshake, PhoneCall } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white py-16 md:py-24">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 -ml-20 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-900 text-xs sm:text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>Nurturing Young Minds from LKG to 8th Standard</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
              Igniting Potential, <br />
              Building Strong Character at <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-blue-600 to-indigo-600">
                Senthilvel Vidyalaya
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Located in Pakkudi, Pudukkottai, we provide quality value-based schooling with balanced academic rigour, modern sports, holistic child safety, and personalized teacher attention.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#admissions"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="tel:9789277169"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-slate-800 hover:text-blue-900 border-2 border-slate-200 hover:border-blue-900 font-bold px-7 py-3.5 rounded-xl transition-all shadow-sm"
              >
                <PhoneCall className="w-5 h-5 text-blue-600" />
                <span>Call Admissions</span>
              </a>
            </div>

            {/* Highlights pill tags */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">Safe Campus</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Award className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">LKG to 8th Standard</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <HeartHandshake className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">Individual Care</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card with Image & Admission badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main School Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Senthilvel Vidyalaya School Campus"
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-sm font-medium text-blue-200">Pakkudi, Pudukkottai</p>
                  <p className="text-lg font-bold">Inspiring the Next Generation of Thinkers</p>
                </div>
              </div>

              {/* Floating Highlight Box */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 font-bold text-xl">
                  8+
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Grades Covered</p>
                  <p className="text-sm font-bold text-slate-800">LKG, UKG & Classes 1 - 8</p>
                </div>
              </div>

              {/* Floating Quick Contact Box */}
              <div className="absolute -top-5 -right-5 bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-4 rounded-2xl shadow-xl hidden sm:block">
                <p className="text-xs text-blue-200 font-medium">Direct Admission Desk</p>
                <p className="text-sm font-bold text-amber-300">9789277169 / 9445987169</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
