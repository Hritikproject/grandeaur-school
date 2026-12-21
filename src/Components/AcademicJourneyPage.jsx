import React from "react";
import { BookOpen, Calculator, Globe, Laptop, ArrowUpRight, Home, FlaskConical, Award, Briefcase } from "lucide-react";

export function AcademicJourneyPage({ onNavigate }) {
  const earlyYearsSubjects = [
    { title: "English", icon: <BookOpen className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Mathematics", icon: <Calculator className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Hindi", icon: <span className="font-serif font-bold text-lg text-[#064B2C]">अ</span> },
    { title: "Environmental Studies", icon: <Globe className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Art & Craft", icon: <BookOpen className="w-5 h-5 stroke-[1.8]" /> },
  ];

  const primarySubjects = [
    { title: "English", icon: <BookOpen className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Mathematics", icon: <Calculator className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Hindi", icon: <span className="font-serif font-bold text-lg text-[#064B2C]">अ</span> },
    { title: "Science", icon: <FlaskConical className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Social Science", icon: <Globe className="w-5 h-5 stroke-[1.8]" /> },
  ];

  const middleSchoolSubjects = [
    { title: "English & Lit", icon: <BookOpen className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Advanced Math", icon: <Calculator className="w-5 h-5 stroke-[1.8]" /> },
    { title: "General Science", icon: <FlaskConical className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Social Studies", icon: <Globe className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Computer Science", icon: <Laptop className="w-5 h-5 stroke-[1.8]" /> },
  ];

  const seniorSecondarySubjects = [
    { title: "Science Stream", icon: <FlaskConical className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Commerce Stream", icon: <Briefcase className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Humanities", icon: <Globe className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Mathematics", icon: <Calculator className="w-5 h-5 stroke-[1.8]" /> },
    { title: "Career Prep", icon: <Award className="w-5 h-5 stroke-[1.8]" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#343434] pt-20 font-['Plus_Jakarta_Sans',sans-serif]">

      {/* Boxed Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex flex-wrap items-center gap-2 text-slate-600 text-xs sm:text-sm font-medium" aria-label="Breadcrumb">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 hover:text-[#064B2C] transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Academics</span>
          <span className="text-slate-400">/</span>
          <span className="text-[#064B2C] font-semibold">Academic Journey</span>
        </nav>
      </div>

      {/* 1. Early Years Section (Image Left, Content Right) */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <div className="lg:col-span-6 w-full">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-[#EAE3D2] h-[380px] sm:h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1000&auto=format&fit=crop"
                alt="Teacher with kindergarten children learning and crafting"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[2px] bg-[#8F1018]" />
              <span className="text-xs sm:text-sm font-bold tracking-[2.5px] text-[#8F1018] uppercase">
                NURSERY – CLASS II
              </span>
              <div className="w-10 h-[2px] bg-[#8F1018]" />
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl font-bold font-serif text-[#064B2C] tracking-tight leading-[1.15]">
                Early Years
              </h1>
              <p className="text-xl sm:text-2xl font-serif italic text-[#8F1018] leading-snug">
                Where Learning Begins with Wonder
              </p>
            </div>

            <p className="text-slate-700 text-base sm:text-lg font-normal leading-[1.6]">
              A joyful and nurturing start to a lifelong learning journey. Our Early Years program focuses on curiosity, creativity, communication and essential life skills through play, exploration and hands-on activities.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-1">
              {earlyYearsSubjects.map((sub, index) => (
                <div
                  key={index}
                  className="bg-[#F5F3E8] hover:bg-[#eae6d4] transition-all duration-300 rounded-2xl p-3.5 flex flex-col items-center justify-center text-center gap-2 border border-slate-200/60 shadow-sm hover:-translate-y-1 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-white text-[#064B2C] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {sub.icon}
                  </div>
                  <span className="text-[#064B2C] font-semibold text-xs sm:text-sm">
                    {sub.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => alert("Exploring Early Years program details...")}
                className="inline-flex items-center gap-2 bg-[#A51627] hover:bg-[#8e1221] text-white text-base font-bold px-7 py-3 rounded-full shadow-md shadow-[#A51627]/20 transition-all duration-300 group cursor-pointer"
              >
                <span>Explore Early Years</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Primary School Section (Classes III–V) (Content Left, Image Right) */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FFF9F0] border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <div className="lg:col-span-6 flex flex-col justify-center space-y-4 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[2px] bg-[#A51E22]" />
              <span className="text-xs sm:text-sm font-bold tracking-[2.5px] text-[#A51E22] uppercase">
                CLASSES III – V
              </span>
              <div className="w-10 h-[2px] bg-[#A51E22]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#064B27] tracking-tight leading-[1.15]">
                Primary
              </h2>
              <p className="text-xl sm:text-2xl font-serif italic text-[#A51E22] leading-snug">
                Building Strong Foundations in Reading, Number and Thinking
              </p>
            </div>

            <p className="text-slate-700 text-base sm:text-lg font-normal leading-[1.6]">
              Primary years deepen the foundations of learning with a focus on reading, writing, number fluency, curiosity about science and society, and the development of key life skills such as confidence and teamwork.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-1">
              {primarySubjects.map((sub, index) => (
                <div
                  key={index}
                  className="bg-[#F5F3E8] hover:bg-[#eae6d4] transition-all duration-300 rounded-2xl p-3.5 flex flex-col items-center justify-center text-center gap-2 border border-slate-200/60 shadow-sm hover:-translate-y-1 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-white text-[#064B27] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {sub.icon}
                  </div>
                  <span className="text-[#064B27] font-semibold text-xs sm:text-sm">
                    {sub.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => alert("Exploring Primary program details...")}
                className="inline-flex items-center gap-2 bg-[#A51627] hover:bg-[#8e1221] text-white text-base font-bold px-7 py-3 rounded-full shadow-md shadow-[#A51627]/20 transition-all duration-300 group cursor-pointer"
              >
                <span>Explore Primary</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 w-full order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-[#EAE3D2] h-[380px] sm:h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1000&auto=format&fit=crop"
                alt="Primary school students studying actively in classroom"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 3. Middle School Section (Classes VI–VIII) (Image Left, Content Right) */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <div className="lg:col-span-6 w-full">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-[#EAE3D2] h-[380px] sm:h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop"
                alt="Middle school students in science laboratory and classroom"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[2px] bg-[#8F1018]" />
              <span className="text-xs sm:text-sm font-bold tracking-[2.5px] text-[#8F1018] uppercase">
                CLASSES VI – VIII
              </span>
              <div className="w-10 h-[2px] bg-[#8F1018]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#064B2C] tracking-tight leading-[1.15]">
                Middle School
              </h2>
              <p className="text-xl sm:text-2xl font-serif italic text-[#8F1018] leading-snug">
                Exploring Ideas, Building Skills and Shaping Character
              </p>
            </div>

            <p className="text-slate-700 text-base sm:text-lg font-normal leading-[1.6]">
              Middle school is a stage of exploration and growth where students discover their interests, develop critical thinking, and build real-world skills through interactive learning, STEM labs, and collaborative projects.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-1">
              {middleSchoolSubjects.map((sub, index) => (
                <div
                  key={index}
                  className="bg-[#F5F3E8] hover:bg-[#eae6d4] transition-all duration-300 rounded-2xl p-3.5 flex flex-col items-center justify-center text-center gap-2 border border-slate-200/60 shadow-sm hover:-translate-y-1 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-white text-[#064B2C] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {sub.icon}
                  </div>
                  <span className="text-[#064B2C] font-semibold text-xs sm:text-sm">
                    {sub.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => alert("Exploring Middle School program details...")}
                className="inline-flex items-center gap-2 bg-[#A51627] hover:bg-[#8e1221] text-white text-base font-bold px-7 py-3 rounded-full shadow-md shadow-[#A51627]/20 transition-all duration-300 group cursor-pointer"
              >
                <span>Explore Middle School</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Senior Secondary Section (Classes IX–XII) (Content Left, Image Right) */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FFF9F0] border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <div className="lg:col-span-6 flex flex-col justify-center space-y-4 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[2px] bg-[#A51E22]" />
              <span className="text-xs sm:text-sm font-bold tracking-[2.5px] text-[#A51E22] uppercase">
                CLASSES IX – XII
              </span>
              <div className="w-10 h-[2px] bg-[#A51E22]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#064B27] tracking-tight leading-[1.15]">
                Senior Secondary
              </h2>
              <p className="text-xl sm:text-2xl font-serif italic text-[#A51E22] leading-snug">
                Future-Ready Pathways for University and Career Excellence
              </p>
            </div>

            <p className="text-slate-700 text-base sm:text-lg font-normal leading-[1.6]">
              Senior Secondary education provides specialized streams in Science, Commerce, and Humanities. We empower students with advanced academic rigor, career counseling, university placement support, and leadership development.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-1">
              {seniorSecondarySubjects.map((sub, index) => (
                <div
                  key={index}
                  className="bg-[#F5F3E8] hover:bg-[#eae6d4] transition-all duration-300 rounded-2xl p-3.5 flex flex-col items-center justify-center text-center gap-2 border border-slate-200/60 shadow-sm hover:-translate-y-1 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-white text-[#064B27] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {sub.icon}
                  </div>
                  <span className="text-[#064B27] font-semibold text-xs sm:text-sm">
                    {sub.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => alert("Exploring Senior Secondary program details...")}
                className="inline-flex items-center gap-2 bg-[#A51627] hover:bg-[#8e1221] text-white text-base font-bold px-7 py-3 rounded-full shadow-md shadow-[#A51627]/20 transition-all duration-300 group cursor-pointer"
              >
                <span>Explore Senior Secondary</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 w-full order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-[#EAE3D2] h-[380px] sm:h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"
                alt="Senior secondary students collaborating on university and career projects"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
