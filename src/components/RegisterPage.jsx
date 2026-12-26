import React, { useState } from 'react';
import { UserPlus, CheckCircle2, Phone, Mail, MapPin, Send, HelpCircle } from 'lucide-react';

const RegisterPage = ({ onAddApplication, setCurrentPage }) => {
  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    email: '',
    gradeApplying: 'LKG',
    dateOfBirth: '',
    gender: 'Male',
    address: '',
    message: ''
  });

  const [submittedApp, setSubmittedApp] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newApp = {
      id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      ...formData,
      status: 'Pending',
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    };

    onAddApplication(newApp);
    setSubmittedApp(newApp);
  };

  const handleReset = () => {
    setSubmittedApp(null);
    setFormData({
      parentName: '',
      studentName: '',
      phone: '',
      email: '',
      gradeApplying: 'LKG',
      dateOfBirth: '',
      gender: 'Male',
      address: '',
      message: ''
    });
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-xs mb-3">
            <UserPlus className="w-4 h-4 text-emerald-700" />
            <span>Official Admission Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Student Admission Registration (LKG to 8th)
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Enroll your child at Senthilvel Vidyalaya, Pakkudi, Pudukkottai. Submit the registration form below, and our administration team will review and contact you with enrollment confirmation.
          </p>
        </div>

        {submittedApp ? (
          /* Success Screen with Application Card */
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-emerald-100 text-center animate-in fade-in duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Registration Successful
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 mb-2">
              Application Submitted Successfully!
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto mb-6">
              Thank you for registering at <strong>Senthilvel Vidyalaya</strong>. Your application has been logged into our school admin database.
            </p>

            {/* Application Summary Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-md mx-auto mb-8 space-y-2.5 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500 font-medium">Application Reference ID:</span>
                <span className="font-extrabold text-blue-900">{submittedApp.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Student Name:</span>
                <span className="font-semibold text-slate-900">{submittedApp.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Class Applied:</span>
                <span className="font-semibold text-amber-700">{submittedApp.gradeApplying}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Parent / Guardian:</span>
                <span className="font-semibold text-slate-900">{submittedApp.parentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Contact Phone:</span>
                <span className="font-semibold text-slate-900">{submittedApp.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Submission Date:</span>
                <span className="font-semibold text-slate-700">{submittedApp.submittedAt}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 text-sm"
              >
                Register Another Student
              </button>
              <button
                onClick={() => setCurrentPage('photos')}
                className="px-6 py-3 rounded-xl bg-blue-900 font-semibold text-white hover:bg-blue-800 text-sm shadow-md"
              >
                Explore Campus Photos
              </button>
            </div>
          </div>
        ) : (
          /* Admission Form Card */
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Student Details Section */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 pb-2 border-b border-slate-100 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center">1</span>
                  Student Information
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Student Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. S. Tharun"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Class Seeking Admission *
                    </label>
                    <select
                      value={formData.gradeApplying}
                      onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="LKG">LKG (Lower Kindergarten)</option>
                      <option value="UKG">UKG (Upper Kindergarten)</option>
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

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Gender *
                    </label>
                    <div className="flex gap-4 pt-2">
                      {['Male', 'Female'].map((g) => (
                        <label key={g} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={formData.gender === g}
                            onChange={() => setFormData({ ...formData, gender: g })}
                            className="text-blue-900 focus:ring-blue-600"
                          />
                          <span>{g}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Parent & Contact Details Section */}
              <div className="pt-4">
                <h3 className="text-lg font-bold text-slate-900 pb-2 border-b border-slate-100 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center">2</span>
                  Parent / Guardian Details
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. M. Senthil Kumar"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Primary Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10 digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. senthilvelvidyalaya@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Village / Town (Pudukkottai area)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Pakkudi / Pudukkottai"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Any Questions or Notes (Van route requirement, prior school details...)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us any special queries or requests..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  By submitting, our school office at Pakkudi will receive your student details immediately.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Application</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default RegisterPage;
