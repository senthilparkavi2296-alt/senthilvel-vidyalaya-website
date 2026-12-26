import React, { useState } from 'react';
import { 
  Building, MapPin, Phone, Mail, Clock, Send, 
  CheckCircle2, ArrowRight 
} from 'lucide-react';

const InstitutionalContact = ({ onAddApplication, setCurrentPage }) => {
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
      message: formData.message,
      status: 'Pending',
      submittedAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    };

    if (onAddApplication) {
      onAddApplication(newApp);
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white font-sans border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-on-scroll">
          <span className="text-xs font-black tracking-widest text-[#087E8B] uppercase bg-[#F3F6FA] px-3.5 py-1.5 rounded-full border border-slate-200">
            Admissions Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#142B4A] tracking-tight mt-3 mb-2">
            Get in Touch with Senthilvel Vidyalaya
          </h2>
          <div className="w-16 h-1 bg-[#E5B85C] mx-auto mb-4 rounded-full"></div>
          <p className="text-sm sm:text-base text-[#263746]">
            For admissions, transport queries, or campus visits, connect with our administrative office in Pakkudi.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT 5 COLS: Royal Navy Blue Credentials Card */}
          <div className="lg:col-span-5 bg-[#142B4A] text-white rounded-3xl shadow-xl p-8 sm:p-10 flex flex-col justify-between reveal-on-scroll border border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5B85C]"></span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  Campus Admissions Office
                </h3>
              </div>

              <div className="space-y-6 text-xs text-slate-200">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#E5B85C]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">Senthilvel Vidyalaya</p>
                    <p className="text-slate-300 mt-0.5 leading-relaxed">
                      Pakkudi Village, Pudukkottai District,<br />
                      Tamil Nadu &ndash; 622001, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#E5B85C]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-300 text-xs uppercase tracking-wider">Direct Phone Helplines</p>
                    <p className="text-base font-black text-white mt-0.5">
                      <a href="tel:9789277169" className="hover:text-[#E5B85C] transition-colors">9789277169</a>
                    </p>
                    <p className="text-base font-black text-white">
                      <a href="tel:9445987169" className="hover:text-[#E5B85C] transition-colors">9445987169</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#E5B85C]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-300 text-xs uppercase tracking-wider">Official Email Address</p>
                    <p className="text-xs font-semibold text-white mt-0.5 break-all">
                      <a href="mailto:senthilvelvidyalaya@gmail.com" className="hover:underline hover:text-[#E5B85C]">
                        senthilvelvidyalaya@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#E5B85C]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-300 text-xs uppercase tracking-wider">Office Visiting Hours</p>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Monday to Saturday: <strong>8:30 AM &ndash; 5:00 PM</strong>
                    </p>
                    <p className="text-[11px] text-slate-400">Sunday & Public Holidays: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/15 text-[11px] text-slate-300 flex items-center justify-between">
              <span>Classes: LKG to 8th</span>
              <span className="font-bold text-[#E5B85C]">Pakkudi &bull; Pudukkottai</span>
            </div>
          </div>

          {/* RIGHT 7 COLS: Form */}
          <div className="lg:col-span-7 bg-[#F3F6FA] rounded-3xl border border-slate-200 shadow-lg p-8 sm:p-10 reveal-on-scroll">
            <h3 className="text-2xl font-black text-[#142B4A] mb-1">
              Send an Admission Inquiry
            </h3>
            <p className="text-xs text-[#263746] mb-6 font-normal">
              Submit your inquiry and our school administrative office will respond promptly.
            </p>

            {submitted ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#087E8B] mx-auto mb-3" />
                <h4 className="text-base font-bold text-[#142B4A] mb-1">Inquiry Sent Successfully</h4>
                <p className="text-xs text-[#263746] max-w-md mx-auto mb-4">
                  Thank you, <strong>{formData.parentName}</strong>. Our school office will contact you via <strong>{formData.phone}</strong> regarding <strong>{formData.gradeApplying}</strong> admissions.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#087E8B] hover:bg-[#066773] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#263746] mb-1">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senthil Kumar"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#087E8B] focus:outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#263746] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#087E8B] focus:outline-none bg-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#263746] mb-1">
                      Child's Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Child full name"
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#087E8B] focus:outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#263746] mb-1">
                      Class Seeking Admission *
                    </label>
                    <select
                      value={formData.gradeApplying}
                      onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#087E8B] focus:outline-none font-bold text-[#142B4A] bg-white"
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

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#263746] mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. parent@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#087E8B] focus:outline-none bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#263746] mb-1">
                    Your Query / Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Inquire regarding admission seats, bus routes, or documents..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#087E8B] focus:outline-none resize-none bg-white"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('register')}
                    className="text-xs font-bold text-[#087E8B] hover:underline"
                  >
                    Open Online Registration Form &rarr;
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#087E8B] hover:bg-[#066773] text-white font-bold text-xs px-8 py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

export default InstitutionalContact;
