import React from 'react';

export function TermsConditionsPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#FFF9F2] pt-28 pb-20 px-6 sm:px-8 font-['DM_Sans',sans-serif]">
      <div className="max-w-[1000px] mx-auto">
        {/* Breadcrumb */}
        <div className="flex gap-2 items-center text-xs sm:text-sm text-[#4d4b45] mb-6">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#064B38] cursor-pointer">Home</button>
          <span className="text-slate-400">/</span>
          <strong className="text-[#25231f]">Terms & Conditions</strong>
        </div>

        {/* Header */}
        <div className="mb-10 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-3 mb-3 text-xs font-extrabold tracking-[3px] text-[#A20D2A]">
            <span className="w-8 h-[2px] bg-[#A20D2A]" />
            LEGAL AGREEMENT
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#064B38] mb-3">Terms & Conditions</h1>
          <p className="text-slate-600 text-sm">Last updated: December 21, 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#f0ecd8] shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">1. Acceptance of Terms</h2>
            <p>
              Welcome to Grandeaur School. By accessing or using our website, digital portals, or campus facilities, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">2. Admissions & Fee Policies</h2>
            <p>
              Admission to Grandeaur School is subject to meeting eligibility criteria, verification of documents, and availability of seats. Fees once paid (including admission and tuition fees) are governed by the school's refund and cancellation policies established for the academic session.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">3. Code of Conduct</h2>
            <p>
              Students, parents, and visitors are expected to maintain the highest standards of decorum, respect, and integrity while on school premises or participating in school-sanctioned digital and physical events. The school reserves the right to take appropriate disciplinary action in case of violations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">4. Intellectual Property</h2>
            <p>
              All content on this website—including text, graphics, logos, images, audio clips, and software—is the property of Grandeaur School and is protected by copyright and intellectual property laws. Unauthorized reproduction or redistribution is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">5. Modifications to Terms</h2>
            <p>
              Grandeaur School reserves the right to revise or modify these Terms & Conditions at any time without prior notice. Continued use of our website or services following any changes constitutes acceptance of those changes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#064B38]">6. Contact Information</h2>
            <p>
              For any inquiries regarding these Terms & Conditions, please contact:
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
