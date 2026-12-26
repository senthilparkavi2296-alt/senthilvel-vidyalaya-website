import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import WhyChooseSection from './components/WhyChooseSection';
import AcademicsOverview from './components/AcademicsOverview';
import FacilitiesSection from './components/FacilitiesSection';
import CampusSpacesSection from './components/CampusSpacesSection';
import StudentActivitiesSection from './components/StudentActivitiesSection';
import InstitutionalContact from './components/InstitutionalContact';
import InstitutionalFooter from './components/InstitutionalFooter';

// Backpages
import AboutPage from './components/AboutPage';
import LeadershipPage from './components/LeadershipPage';
import AcademicsPage from './components/AcademicsPage';
import FacilitiesPage from './components/FacilitiesPage';
import AdmissionProcessPage from './components/AdmissionProcessPage';
import StudentLifePage from './components/StudentLifePage';
import ContactPage from './components/ContactPage';
import PhotosPage from './components/PhotosPage';
import RegisterPage from './components/RegisterPage';
import AdminPortal from './components/AdminPortal';

import { initialGallery, initialApplications } from './mockData';
import { supabase } from './lib/supabaseClient';

function App() {
  // Navigation states: 'home' | 'about' | 'leadership' | 'academics' | 'facilities' | 'admission-process' | 'student-life' | 'contact' | 'photos' | 'register' | 'admin'
  const [currentPage, setCurrentPage] = useState('home');

  // Shared state for photos & applications
  const [photos, setPhotos] = useState(initialGallery);
  const [applications, setApplications] = useState(initialApplications);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Load admissions from Supabase if configured
  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('admissions')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) {
          setApplications(
            data.map((row) => ({
              id: row.application_code || row.id,
              parentName: row.parent_name,
              studentName: row.student_name,
              phone: row.phone,
              email: row.email || '',
              gradeApplying: row.grade_applying,
              gender: row.gender || 'N/A',
              dateOfBirth: row.date_of_birth || 'N/A',
              address: row.address || 'Pakkudi / Pudukkottai',
              message: row.message || '',
              status: row.status || 'Pending',
              submittedAt: new Date(row.created_at).toLocaleString('en-IN', {
                dateStyle: 'medium',
                timeStyle: 'short',
              }),
            }))
          );
        }
      });
  }, []);

  // Helper to handle new registrations (saves to Supabase when configured)
  const handleAddApplication = async (newApp) => {
    setApplications((prev) => [newApp, ...prev]);
    if (supabase) {
      await supabase.from('admissions').insert([
        {
          application_code: newApp.id,
          parent_name: newApp.parentName,
          student_name: newApp.studentName,
          phone: newApp.phone,
          email: newApp.email || '',
          grade_applying: newApp.gradeApplying,
          gender: newApp.gender || 'N/A',
          date_of_birth: newApp.dateOfBirth || 'N/A',
          address: newApp.address || 'Pakkudi / Pudukkottai',
          message: newApp.message || '',
          status: newApp.status || 'Pending',
        },
      ]);
    }
  };

  // Scroll Reveal Observer Effect (Alpha Cambridge Motion)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll, .reveal-fade');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [currentPage]);

  return (
    <div className="font-sans antialiased text-slate-800 bg-white min-h-screen flex flex-col overflow-x-hidden selection:bg-[#087E8B] selection:text-white">
      {/* Top Header & Navbar (Alpha Cambridge Clean Navigation) */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main className="flex-grow">
        {/* PAGE 1: Home Landing Page (Alpha Cambridge Layout) */}
        {currentPage === 'home' && (
          <>
            {/* 1. Hero Banner with Global Headline & Quick Actions */}
            <HeroBanner setCurrentPage={setCurrentPage} />

            {/* 2. Alpha Cambridge Numbered Pillars (01, 02, 03, 04) */}
            <WhyChooseSection setCurrentPage={setCurrentPage} />

            {/* 3. Campus Infrastructure & Facilities */}
            <FacilitiesSection setCurrentPage={setCurrentPage} />

            {/* 4. Campus Spaces - Moving Image Cards */}
            <CampusSpacesSection />

            {/* 5. Student Activities - Image Cards with Lightbox */}
            <StudentActivitiesSection />

            {/* 6. Admissions Contact Desk */}
            <InstitutionalContact 
              onAddApplication={handleAddApplication}
              setCurrentPage={setCurrentPage}
            />
          </>
        )}

        {/* BACKPAGE 2: Dedicated About Us Page */}
        {currentPage === 'about' && (
          <AboutPage setCurrentPage={setCurrentPage} />
        )}

        {/* BACKPAGE 3: Dedicated Leadership & Principal Desk Page */}
        {currentPage === 'leadership' && (
          <LeadershipPage setCurrentPage={setCurrentPage} />
        )}

        {/* BACKPAGE 4: Dedicated Academics & Curriculum Page */}
        {currentPage === 'academics' && (
          <AcademicsPage setCurrentPage={setCurrentPage} />
        )}

        {/* BACKPAGE 5: Dedicated Facilities & Campus Infrastructure Page */}
        {currentPage === 'facilities' && (
          <FacilitiesPage setCurrentPage={setCurrentPage} />
        )}

        {/* BACKPAGE 6: Dedicated Admission Process & Guidelines Page */}
        {currentPage === 'admission-process' && (
          <AdmissionProcessPage setCurrentPage={setCurrentPage} />
        )}

        {/* BACKPAGE 7: Dedicated Student Life, Clubs & Sports Page */}
        {currentPage === 'student-life' && (
          <StudentLifePage setCurrentPage={setCurrentPage} />
        )}

        {/* BACKPAGE 8: Dedicated Contact Us & Location Desk Page */}
        {currentPage === 'contact' && (
          <ContactPage 
            onAddApplication={handleAddApplication}
            setCurrentPage={setCurrentPage} 
          />
        )}

        {/* BACKPAGE 9: Photos & Campus Gallery Page */}
        {currentPage === 'photos' && (
          <PhotosPage
            photos={photos}
            setCurrentPage={setCurrentPage}
          />
        )}

        {/* BACKPAGE 10: Online Student Admission Registration Form */}
        {currentPage === 'register' && (
          <RegisterPage
            onAddApplication={handleAddApplication}
            setCurrentPage={setCurrentPage}
          />
        )}

        {/* BACKPAGE 11: Admin Management Portal */}
        {currentPage === 'admin' && (
          <AdminPortal
            isAdminLoggedIn={isAdminLoggedIn}
            setIsAdminLoggedIn={setIsAdminLoggedIn}
            photos={photos}
            setPhotos={setPhotos}
            applications={applications}
            setApplications={setApplications}
          />
        )}
      </main>

      {/* Alpha Cambridge Institutional Footer */}
      <InstitutionalFooter
        setCurrentPage={setCurrentPage}
        isAdminLoggedIn={isAdminLoggedIn}
      />
    </div>
  );
}

export default App;
