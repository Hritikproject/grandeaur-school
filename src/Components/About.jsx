import React from "react";
import { ArrowUpRight, Compass, Target, HeartHandshake, Sparkles, CheckCircle2, Award, Users, BookOpen } from "lucide-react";
import campusMain from "../assets/campus.webp";

export function About() {
  const values = [
    {
      title: "Academic Rigor",
      desc: "Fostering deep critical thinking, scientific inquiry, and lifelong intellectual curiosity.",
      icon: Sparkles,
    },
    {
      title: "Global Citizenship",
      desc: "Cultivating empathy, cross-cultural understanding, and responsibility toward our planet.",
      icon: Compass,
    },
    {
      title: "Character & Integrity",
      desc: "Building resilience, ethical leadership, and unwavering moral compass in every student.",
      icon: HeartHandshake,
    },
  ];

  const highlights = [
    { number: "25+", label: "Years of Academic Excellence" },
    { number: "3500+", label: "Successful Alumni Worldwide" },
    { number: "100%", label: "University Placement Rate" },
    { number: "200+", label: "Distinguished Faculty Members" },
  ];

  return (
    <section id="about-us" className="relative bg-[#faf7f0] text-[#073e2d] py-24 overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Background Decorative Elements */}
      <div className="absolute top-12 left-[-80px] w-80 h-80 rounded-full border border-[#990000]/10 pointer-events-none" />
      <div className="absolute bottom-10 right-[-80px] w-96 h-96 rounded-full border border-[#990000]/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* About Us Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-4 mb-2">
            <span className="w-12 h-[1.5px] bg-[#990000]" />
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.25em] uppercase text-[#990000]">
              ABOUT GRANDEAUR SCHOOL
            </span>
            <span className="w-12 h-[1.5px] bg-[#990000]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif text-[#06432f] leading-tight">
            A Legacy of Excellence, <br />
            <span className="text-[#990000] italic">Innovation & Character</span>
          </h2>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
            Discover the story, mission, and vision behind Grandeaur School—where exceptional educators and world-class facilities inspire lifelong achievement.
          </p>
        </div>

        {/* Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-[#d4b65d]/40 shadow-xl shadow-slate-900/5">
          {highlights.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#990000] font-serif mb-1">{item.number}</div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wide">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content Grid: Image & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2.55rem] overflow-hidden shadow-2xl border-2 border-[#d4b65d]/50 bg-slate-100">
              <img
                src={campusMain}
                alt="Grandeaur School campus overview"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                <span className="text-white text-sm font-bold tracking-wide">
                  Our State-of-the-Art Campus Grounds
                </span>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#06432f] text-white p-6 rounded-2xl shadow-2xl hidden sm:block max-w-xs border border-[#d4b65d]/30">
              <p className="text-xs text-[#dfbd56] font-extrabold uppercase tracking-widest mb-1">Our Philosophy</p>
              <p className="text-sm italic text-slate-200">
                "We don't just teach subjects; we ignite curiosity, foster resilience, and shape compassionate leaders."
              </p>
              <p className="text-xs font-bold text-[#dfbd56] mt-3">— Board of Trustees</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#06432f] font-serif">
              Empowering Every Student to Discover Their Unique Potential
            </h3>
            <p className="text-slate-700 leading-relaxed text-base">
              Founded with a pioneering vision to transform international education, Grandeaur School blends time-tested values with forward-thinking pedagogy. Our campus is an inspiring crucible where academic rigor meets holistic development.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "Personalized mentorship and individualized student pathways",
                "World-class STEAM laboratories and creative arts studios",
                "Holistic athletic, cultural, and community leadership programs",
                "Inclusive, safe, and nurturing pastoral care environment"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#fbece7] text-[#990000] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2 bg-[#990000] hover:bg-[#800000] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-[#990000]/25 text-sm transition-all duration-300"
              >
                <span>Join Our Community</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Core Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="bg-white p-8 rounded-3xl border border-[#d4b65d]/40 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#990000]/40 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#fbece7] text-[#990000] flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#990000] group-hover:text-white transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-[#06432f] font-serif mb-3">{v.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{v.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
