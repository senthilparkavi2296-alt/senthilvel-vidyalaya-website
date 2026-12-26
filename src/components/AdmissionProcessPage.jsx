import React from 'react';
import { 
  FileCheck, Clock, Calendar, CheckCircle2, AlertCircle, 
  UserPlus, Phone, Mail, HelpCircle, ArrowRight 
} from 'lucide-react';

const AdmissionProcessPage = ({ setCurrentPage }) => {
  const steps = [
    {
      num: '01',
      title: 'Submission of Application Form',
      desc: 'Fill out the online student registration form on our website or collect an admission packet directly from the school campus desk in Pakkudi.'
    },
    {
      num: '02',
      title: 'Document Verification & Review',
      desc: 'Our admissions desk reviews the submitted details including student date of birth, prior school report cards (if applicable), and contact information.'
    },
    {
      num: '03',
      title: 'Informal Interaction & Campus Tour',
      desc: 'Parents and prospective students are invited to visit our school campus, meet teaching faculty, inspect classrooms, and discuss transport requirements.'
    },
    {
      num: '04',
      title: 'Fee Payment & Enrolment Confirmation',
      desc: 'Upon mutual agreement and seat availability in the desired grade (LKG to 8th), admission is formally confirmed with syllabus and uniform kit issuance.'
    }
  ];

  const documents = [
    'Student Birth Certificate (Photocopy & Original for verification)',
    'Passport-size photographs of the student (4 copies)',
    'Passport-size photographs of parents / guardian (2 copies each)',
    'Aadhar Card photocopy of student and parents',
    'Transfer Certificate (T.C.) & Previous Year Marksheet (For Class 2 to Class 8 applicants)',
    'Community Certificate photocopy (if applicable)'
  ];

  const ageCriteria = [
    { grade: 'L.K.G (Lower Kindergarten)', age: 'Completed 3 Years as of 31st May' },
    { grade: 'U.K.G (Upper Kindergarten)', age: 'Completed 4 Years as of 31st May' },
    { grade: 'Class 1 (First Standard)', age: 'Completed 5 Years as of 31st May' },
    { grade: 'Class 2 to Class 8', age: 'Based on progressive academic criteria & previous T.C.' }
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#002b66] via-[#003b8a] to-[#002b66] text-white py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-white/10 px-3 py-1 rounded">
                Admissions Desk
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 text-white">
                Admission Process & Guidelines
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Everything you need to know about enrolling your child at Senthilvel Vidyalaya for Classes LKG to 8th Standard.
              </p>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-2">
              <button onClick={() => setCurrentPage('home')} className="hover:text-amber-400">Home</button>
              <span>/</span>
              <span className="text-amber-400 font-bold">Admission Process</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        
        {/* Step-by-Step Flow */}
        <div className="bg-white p-8 sm:p-10 rounded-xl shadow-sm border border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-widest text-[#002b66]">Step-by-Step</span>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Simple 4-Step Admission Procedure</h2>
            <div className="w-16 h-1 bg-amber-400 mx-auto mt-2"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-2xl font-black text-[#002b66] mb-3 block">{st.num}</span>
                  <h3 className="font-bold text-sm text-slate-900 mb-2 leading-snug">{st.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setCurrentPage('register')}
              className="bg-[#e11d48] hover:bg-[#be123c] text-white font-black text-xs px-8 py-3.5 rounded-lg shadow uppercase tracking-wider transition-all inline-flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Fill Online Application Now</span>
            </button>
          </div>
        </div>

        {/* 2-Column Details: Age Criteria & Required Documents */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Age Criteria */}
          <div className="lg:col-span-6 bg-white p-7 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-black text-[#002b66] mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              <span>Age Eligibility Criteria</span>
            </h3>

            <div className="space-y-3">
              {ageCriteria.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <strong className="text-slate-900">{item.grade}</strong>
                  <span className="text-slate-600 font-semibold">{item.age}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900">
              Relaxations or assessments can be reviewed during interaction with the admissions counselor.
            </div>
          </div>

          {/* Required Documents */}
          <div className="lg:col-span-6 bg-white p-7 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-black text-[#002b66] mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-600" />
              <span>Checklist of Required Documents</span>
            </h3>

            <div className="space-y-2.5">
              {documents.map((doc, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Help Banner */}
        <div className="bg-[#002b66] text-white rounded-xl p-8 shadow-md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-black uppercase tracking-widest text-amber-300">Have Questions?</span>
              <h3 className="text-xl font-bold">Speak Directly with Admissions Helpdesk</h3>
              <p className="text-xs text-slate-300">Call: 9789277169 / 9445987169 or email senthilvelvidyalaya@gmail.com</p>
            </div>
            <a
              href="tel:9789277169"
              className="bg-amber-400 hover:bg-amber-300 text-[#002b66] font-black text-xs px-6 py-3 rounded uppercase tracking-wider shadow transition-all flex items-center gap-2 flex-shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdmissionProcessPage;
