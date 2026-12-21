import React from 'react';
import { ArrowUpRight, Quote, Check } from 'lucide-react';
import campusImg from '../assets/campus.webp';
import studentsImg from '../assets/students.webp';

export function FounderMessagePage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#fbf8f5] pt-36 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 mb-8">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#990000] transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => { onNavigate('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#990000] transition-colors">About Us</button>
          <span>/</span>
          <span className="text-[#990000] font-semibold">Founder's Message</span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Founder Photo Card */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#D9A323] shadow-2xl bg-white p-3">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100">
                <img
                  src={campusImg}
                  alt="Founder & Chairman - Grandeaur School"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-serif font-bold text-[#073F2E] mb-1">
                  Dr. R. K. Sharma
                </h3>
                <p className="text-xs font-extrabold tracking-[2px] text-[#990000] uppercase mb-3">
                  Founder & Chairman, Grandeaur Group
                </p>
                <div className="w-16 h-0.5 bg-[#D9A323] mx-auto rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Right Column: Message & Vision */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 w-16 h-16 text-[#D9A323]/15 pointer-events-none" />

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#073F2E] mb-6">
                "Education is not merely the accumulation of facts, but the training of the mind to think."
              </h2>

              <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed">
                <p>
                  Welcome to Grandeaur School, where we believe that every child is born with boundless potential waiting to be unlocked. When we established Grandeaur, our vision was clear: to create an institution that bridges traditional Indian values with contemporary global pedagogy.
                </p>
                <p>
                  In today's fast-evolving world, academic proficiency alone is not enough. Our students must be equipped with critical thinking, emotional intelligence, adaptability, and unwavering moral integrity. Our campus provides an environment where curiosity is celebrated, questions are encouraged, and character is forged through holistic experiences.
                </p>
                <p>
                  We are deeply committed to partnering with parents and educators to ensure that every student who walks through our gates leaves as a confident, compassionate leader ready to make a positive mark on society.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h4 className="font-serif font-bold text-xl text-[#073F2E]">Dr. R. K. Sharma</h4>
                  <p className="text-sm text-slate-500">Founder & Chairman</p>
                </div>
                {/* Signature facsimile */}
                <div className="font-serif italic text-2xl text-[#990000] font-bold tracking-wider opacity-90">
                  R. K. Sharma
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
