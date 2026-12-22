import React from 'react';

export function PrivacyPolicyPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#FFF9F2] pt-28 pb-20 px-6 sm:px-8 font-['DM_Sans',sans-serif]">
      <div className="max-w-[1000px] mx-auto">
        {/* Breadcrumb */}
        <div className="flex gap-2 items-center text-xs sm:text-sm text-[#4d4b45] mb-6">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#064B38] cursor-pointer">Home</button>
          <span className="text-slate-400">/</span>
          <strong className="text-[#25231f]">Privacy Policy</strong>
        </div>

        {/* Header */}
        <div className="mb-10 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-3 mb-3 text-xs font-extrabold tracking-[3px] text-[#A20D2A]">
            <span className="w-8 h-[2px] bg-[#A20D2A]" />
            LEGAL & COMPLIANCE
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#064B38] mb-3">Privacy Policy</h1>
          <p className="text-slate-600 text-sm">Last updated: December 21, 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#f0ecd8] shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">1. Introduction</h2>
            <p>
              Grandeaur School ("we", "our", or "us") is committed to protecting the privacy and security of personal information collected from students, parents, guardians, faculty, and website visitors. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website or interact with our institution.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">2. Information We Collect</h2>
            <p>We may collect personal and non-personal information when you interact with our admissions, enquiry, and academic portals:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Personal identification details (student name, parent/guardian name, date of birth, gender).</li>
              <li>Contact details (residential address, email address, phone numbers).</li>
              <li>Academic history, previous transcripts, and transfer certificates.</li>
              <li>Digital and technical data (IP address, browser type, device information via cookies and analytics).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">3. How We Use Your Information</h2>
            <p>The information collected is used strictly for educational, administrative, and communication purposes, including:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Processing student admissions, evaluations, and enrollments.</li>
              <li>Communicating important school announcements, circulars, fee notifications, and event updates.</li>
              <li>Maintaining academic records and regulatory compliance with educational boards (e.g., CBSE).</li>
              <li>Ensuring campus security and student safety.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">4. Data Security</h2>
            <p>
              We implement robust administrative, technical, and physical security measures to protect your personal data against unauthorized access, disclosure, alteration, or destruction. Access to personal information is strictly restricted to authorized school personnel.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">5. Contact Us</h2>
            <p>
              If you have any questions or concerns regarding this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="bg-[#FFF9F2] p-4 rounded-2xl border border-[#ebdccb] text-slate-800 font-medium">
              <p><strong>Grandeaur School</strong></p>
              <p>Bajarawala, Near Bangali Kothi, Dehradun, Uttarakhand 248001</p>
              <p>Email: info@grandeaurschool.com | Phone: +91 89541 03100</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
