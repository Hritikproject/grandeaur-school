import React from 'react';
import PrincipalMessage from './PrincipalMessage';

export function PrincipalMessagePage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#FFFAF4] pt-36 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#990000] transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => { onNavigate('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#990000] transition-colors">About Us</button>
          <span>/</span>
          <span className="text-[#990000] font-semibold">Principal's Message</span>
        </div>
      </div>

      <PrincipalMessage />
    </div>
  );
}
