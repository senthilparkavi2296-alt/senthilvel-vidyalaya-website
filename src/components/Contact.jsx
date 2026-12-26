import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    gradeApplying: 'LKG',
    childName: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full">
            Admissions & Enquiries
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4">
            Connect With Senthilvel Vidyalaya
          </h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-slate-600">
            Admissions are open for classes <strong>LKG up to 8th Standard</strong>. Visit our campus in Pakkudi, call our helpdesk, or submit the form below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Official Contact Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-60 h-60 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">School Office</h3>
              <p className="text-blue-200 text-sm mb-8 leading-relaxed">
                Feel free to reach out to our admission counselors or headmistress desk for syllabus details, school timings, and fee structures.
              </p>

              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200">Campus Address</h4>
                    <p className="text-base font-semibold text-white mt-0.5">
                      Senthilvel Vidyalaya
                    </p>
                    <p className="text-sm text-blue-100">
                      Pakkudi, Pudukkottai District,<br />Tamil Nadu, India
                    </p>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200">Phone Numbers</h4>
                    <p className="text-base font-bold text-amber-300 mt-0.5">
                      <a href="tel:9789277169" className="hover:underline">9789277169</a>
                    </p>
                    <p className="text-base font-bold text-amber-300">
                      <a href="tel:9445987169" className="hover:underline">9445987169</a>
                    </p>
                    <p className="text-xs text-blue-200 mt-0.5">(Available 8:00 AM - 6:00 PM)</p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200">Email Address</h4>
                    <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                      <a href="mailto:senthilvelvidyalaya@gmail.com" className="hover:text-amber-300 underline underline-offset-2">
                        senthilvelvidyalaya@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Office Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200">Visiting Hours</h4>
                    <p className="text-sm text-blue-100 mt-0.5">
                      Monday – Saturday: 8:30 AM to 5:00 PM
                    </p>
                    <p className="text-xs text-blue-300">Sunday: Closed</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom quick badge */}
            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-blue-200 flex items-center justify-between">
              <span>Co-Ed &bull; LKG to 8th</span>
              <span className="text-amber-300 font-bold">Pakkudi &bull; Pudukkottai</span>
            </div>

          </div>

          {/* Right Column: Admission Enquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100 flex flex-col justify-center" id="admissions">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Admission Enquiry Form</h3>
            <p className="text-sm text-slate-600 mb-6">
              Fill in your details below and our school representative will call you back promptly.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-xl font-bold text-emerald-950 mb-2">Thank You, Parent!</h4>
                <p className="text-sm text-emerald-800 max-w-md mx-auto mb-4">
                  We have received your admission enquiry for <strong>{formData.gradeApplying}</strong>. Our school office will contact you on <strong>{formData.phone || 'your phone number'}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-emerald-600 text-white font-semibold text-xs px-5 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9789277169"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Student Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Child's full name"
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Seeking Class *
                    </label>
                    <select
                      value={formData.gradeApplying}
                      onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800 font-medium"
                    >
                      <option value="LKG">LKG</option>
                      <option value="UKG">UKG</option>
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

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. parent@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Enquiry Details / Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ask about school bus routes, documents needed, timings..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Admission Enquiry</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
