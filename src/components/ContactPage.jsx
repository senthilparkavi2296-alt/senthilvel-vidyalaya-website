import React, { useState } from 'react';
import { 
  Building, MapPin, Phone, Mail, Clock, Send, 
  CheckCircle2, AlertCircle, Compass 
} from 'lucide-react';

const ContactPage = ({ onAddApplication, setCurrentPage }) => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    gradeApplying: 'LKG',
    childName: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newApp = {
      id: `ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
      parentName: formData.parentName,
      studentName: formData.childName || 'Inquiry Student',
      phone: formData.phone,
      email: formData.email,
      gradeApplying: formData.gradeApplying,
      gender: 'N/A',
      dateOfBirth: 'N/A',
      address: 'Pakkudi / Pudukkottai',
      message: `[Subject: ${formData.subject}] ${formData.message}`,
      status: 'Pending',
      submittedAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    };

    if (onAddApplication) {
      onAddApplication(newApp);
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans pb-16">
      {/* Page Header Banner */}
      <div className="bg-[#0f2747] text-white py-14 border-b-2 border-[#d99918]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded">
                Contact Desk
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 text-white">
                Contact Senthilvel Vidyalaya
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Get in touch with our admissions and administrative office in Pakkudi, Pudukkottai.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-300">Home</button>
              <span>/</span>
              <span className="text-amber-300 font-bold">Contact</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        
        {/* 3 Quick Contact Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">School Location</h4>
              <p className="text-sm font-bold text-slate-900 mt-1">Senthilvel Vidyalaya School</p>
              <p className="text-xs text-slate-600 mt-0.5">Pakkudi, Illupur Taluk, Pudukkottai District, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Telephone Lines</h4>
              <p className="text-sm font-bold text-slate-900 mt-1">
                <a href="tel:9789277169" className="hover:text-[#0f2747]">9789277169</a>
              </p>
              <p className="text-sm font-bold text-slate-900">
                <a href="tel:9445987169" className="hover:text-[#0f2747]">9445987169</a>
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Helpline available Monday &ndash; Saturday</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0f2747] flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Official Email</h4>
              <p className="text-xs font-bold text-slate-900 mt-1 break-all">
                <a href="mailto:senthilvelvidyalaya@gmail.com" className="hover:underline">
                  senthilvelvidyalaya@gmail.com
                </a>
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Direct inquiries & admissions communication</p>
            </div>
          </div>
        </div>

        {/* 2-Column Main Contact Block */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 5 Cols: Office Details & Directions */}
          <div className="lg:col-span-5 bg-[#0f2747] text-white rounded-xl shadow-sm p-8 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">Office Timings</span>
              <h3 className="text-xl font-bold mt-1 text-white">Visiting & Enquiries Desk</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Parents are warmly invited to visit our school campus to inspect classrooms, meet academic coordinators, and understand transport details.
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-700 pt-4 text-xs text-slate-200">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div>
                  <strong className="text-white block">Monday to Friday:</strong>
                  <span>8:30 AM &ndash; 5:00 PM</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div>
                  <strong className="text-white block">Saturday:</strong>
                  <span>8:30 AM &ndash; 3:00 PM</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <div>
                  <strong className="text-white block">Sunday & Public Holidays:</strong>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">Location & Landmark</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Situated along the central Pakkudi road with direct vehicular access from Alangudi, Pudukkottai town, and surrounding rural routes.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-white/10 text-xs text-slate-200 flex items-center justify-between">
              <span>Classes: LKG to 8th Standard</span>
              <strong className="text-white">Co-Educational</strong>
            </div>
          </div>

          {/* Right 7 Cols: Official Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-[#0f2747] mb-1">
              Send an Official Inquiry
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Our administrative staff will process your query and connect with you promptly.
            </p>

            {submitted ? (
              <div className="p-8 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Inquiry Logged Successfully</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.parentName}</strong>. Our school office will contact you via <strong>{formData.phone}</strong> regarding your query for <strong>{formData.gradeApplying}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#0f2747] text-white font-semibold text-xs px-5 py-2.5 rounded hover:bg-[#16355c] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senthil Kumar"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Child's Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Student full name"
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Class Seeking Admission *
                    </label>
                    <select
                      value={formData.gradeApplying}
                      onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none font-medium text-slate-800"
                    >
                      <option value="LKG">L.K.G (Lower Kindergarten)</option>
                      <option value="UKG">U.K.G (Upper Kindergarten)</option>
                      <option value="1st Standard">Class 1</option>
                      <option value="2nd Standard">Class 2</option>
                      <option value="3rd Standard">Class 3</option>
                      <option value="4th Standard">Class 4</option>
                      <option value="5th Standard">Class 5</option>
                      <option value="6th Standard">Class 6</option>
                      <option value="7th Standard">Class 7</option>
                      <option value="8th Standard">Class 8</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. parent@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none text-slate-800"
                    >
                      <option value="New Admission">New Admission Inquiry</option>
                      <option value="School Bus Route">School Bus / Van Route</option>
                      <option value="Fee Structure">Fee Structure Inquiry</option>
                      <option value="General Information">General School Information</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Your Message / Specific Question *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Please specify any questions regarding admissions, transport availability, or school timings..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#0f2747] focus:outline-none resize-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('register')}
                    className="text-xs font-medium text-[#0f2747] hover:underline"
                  >
                    Direct Student Admission Form &rarr;
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#0f2747] hover:bg-[#16355c] text-white font-semibold text-xs px-8 py-3 rounded-lg shadow-sm transition-all uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Inquiry</span>
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

        {/* Find Our School - Interactive Google Map Section */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-black tracking-widest text-[#087E8B] uppercase bg-[#F3F6FA] px-3 py-1 rounded-full border border-slate-200">
                Campus Location
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B4A] tracking-tight mt-2">
                Find Our School
              </h2>
              <p className="text-xs sm:text-sm text-[#263746] mt-1">
                Senthilvel Vidyalaya School, Pakkudi, Illupur Taluk, Pudukkottai District, Tamil Nadu, India
              </p>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Senthilvel+Vidyalaya+School,+Pakkudi,+Illupur+Taluk,+Pudukkottai+District,+Tamil+Nadu,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#087E8B] hover:bg-[#066773] text-white font-bold text-xs px-6 py-3 rounded-full shadow-md transition-all uppercase tracking-wider flex-shrink-0"
            >
              <MapPin className="w-4 h-4 text-[#E5B85C]" />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="w-full h-72 sm:h-96 rounded-xl overflow-hidden border border-slate-200 bg-[#F3F6FA]">
            <iframe
              title="Senthilvel Vidyalaya School Location Map"
              src="https://maps.google.com/maps?q=Senthilvel%20Vidyalaya%20School,%20Pakkudi,%20Illupur%20Taluk,%20Pudukkottai%20District,%20Tamil%20Nadu,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
