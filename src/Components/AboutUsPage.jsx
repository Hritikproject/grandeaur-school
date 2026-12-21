import React from "react";
import { Home, Compass, Target, HeartHandshake, Sparkles, CheckCircle2, Award, Users, BookOpen, Shield, Globe, ChevronRight, Eye } from "lucide-react";
import campusMain from "../assets/campus.webp";
import studentsImg from "../assets/students.webp";
import { SaraswatiMotto } from "./SaraswatiMotto";
import { LeadershipSection } from "./LeadershipSection";

export function AboutUsPage({ onNavigate }) {
  const values = [
    {
      title: "Academic Rigor",
      desc: "Fostering deep critical thinking, scientific inquiry, and lifelong intellectual curiosity across all grade levels.",
      icon: Sparkles,
    },
    {
      title: "Global Citizenship",
      desc: "Cultivating empathy, cross-cultural understanding, and responsibility toward our planet and global community.",
      icon: Compass,
    },
    {
      title: "Character & Integrity",
      desc: "Building resilience, ethical leadership, and unwavering moral compass in every student.",
      icon: HeartHandshake,
    },
    {
      title: "Innovation & Creativity",
      desc: "Encouraging out-of-the-box problem solving through cutting-edge technology and arts integration.",
      icon: Target,
    },
  ];


  const milestones = [
    { year: "1998", title: "Foundation Established", desc: "Grandeaur School was founded with a vision to redefine holistic international education." },
    { year: "2008", title: "Campus Expansion", desc: "Added state-of-the-art STEAM labs, Olympic-sized sports arena, and arts conservatory." },
    { year: "2016", title: "Global Accreditation", desc: "Received top international board accreditations and recognition for excellence in pedagogy." },
    { year: "2026", title: "A Beacon of Future Readiness", desc: "Celebrating 25+ years of shaping kind leaders, confident learners, and global citizens." },
  ];

  return (
    <div className="min-h-screen bg-[#fbf8f5] text-[#073e2d] pt-20 font-['Plus_Jakarta_Sans',sans-serif]">

      {/* Exact Reference About Us Hero Section */}
      <section className="relative w-full h-[570px] lg:h-[600px] overflow-hidden bg-[#002B22] flex flex-col justify-between">
        {/* Background Campus Image with Gradient Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${campusMain})`,
            backgroundPosition: "center right",
          }}
        />

        {/* Deep forest-green gradient overlay from left to right */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, #002B22 0%, #003B2D 48%, rgba(0, 59, 45, 0.45) 100%)",
          }}
        />

        {/* Hero Content - Vertically Centered with 8-9% Horizontal Padding */}
        <div className="relative z-10 my-auto px-[8%] sm:px-[8.5%] lg:px-[9%] py-12 flex flex-col justify-center">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white text-xs sm:text-sm font-['Plus_Jakarta_Sans',sans-serif] mb-6 opacity-90">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span className="text-white/50">/</span>
            <span className="text-white font-medium">About Us</span>
          </div>

          {/* Section Label */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-[#F5B51B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[3px] text-[#F5B51B] uppercase">
              OUR STORY
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-bold font-serif tracking-tight text-white leading-[1.1] mb-5 max-w-4xl">
            About Grandeaur <span className="text-[#F5B51B]">School</span>
          </h1>

          {/* Description */}
          <p className="text-white/90 text-lg sm:text-[21px] font-['Plus_Jakarta_Sans',sans-serif] leading-[1.55] max-w-[850px]">
            A premier educational institution dedicated to academic excellence, character building and the holistic development of every child.
          </p>
        </div>

        {/* Bottom Three-Colour Brand Accent Strip */}
        <div className="relative z-20 w-full h-2.5 sm:h-3 grid grid-cols-3">
          <div className="bg-[#A90F2D]" />
          <div className="bg-[#F5B51B]" />
          <div className="bg-[#003B2D]" />
        </div>
      </section>

      {/* "Our Journey Since 2006" Section */}
      <section className="gs-journey">
        <div className="gs-journey-container">

          {/* LEFT CONTENT */}
          <div className="gs-journey-content">
            <h2 className="gs-journey-title">
              <span>Our Journey</span>{" "}
              <em>Since 2006</em>
            </h2>

            <div className="gs-gold-line" />

            <div className="gs-journey-description">
              <p>
                Grandeaur School was established in{" "}
                <strong>2006</strong> with a vision to provide
                quality education that nurtures young minds,
                builds strong values and empowers students
                for a better tomorrow.
              </p>

              <p>
                Over the years, the school has grown steadily,
                earning the trust of parents and learners, and
                is now a sought-after institution known for
                academic excellence and holistic development.
              </p>
            </div>

            <div className="gs-journey-quote">
              <p>
                Committed to academic excellence, character
                building and the all-round development of
                every child.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE COMPOSITION */}
          <div className="gs-journey-visual">

            <div className="gs-arch-frame">
              <img
                src={campusMain}
                alt="Grandeaur School campus building"
                className="gs-school-image"
              />
            </div>

            <div className="gs-students-frame">
              <img
                src={studentsImg}
                alt="Students learning together"
              />
            </div>

            <div className="gs-bottom-swoosh" />
          </div>

        </div>
      </section>

      {/* "Our Beginning" Sticky-Image Section */}
      <section className="gs-beginning">
        <div className="gs-beginning-container">

          {/* LEFT SIDE - Sticky Historical Image */}
          <div className="gs-beginning-sticky-wrapper">
            <div className="gs-historical-image-box">
              <img
                src={campusMain}
                alt="Grandeur School early campus"
                className="gs-historical-image"
              />
            </div>
          </div>

          {/* RIGHT SIDE - History Content */}
          <div className="gs-beginning-content">
            <div className="gs-beginning-eyebrow-wrap">
              <span className="gs-eyebrow-line" />
              <span className="gs-beginning-eyebrow">OUR BEGINNING</span>
              <span className="gs-eyebrow-line" />
            </div>

            <h2 className="gs-beginning-title">
              <span className="gs-title-green">From a Modest Start to</span><br />
              <span className="gs-title-burgundy">a Trusted Institution</span>
            </h2>

            <div className="gs-gold-line" />

            <div className="gs-beginning-paragraphs">
              <p>
                <strong>Grandeur School</strong> began its journey with a small campus and a big dream — to provide meaningful, value-based education to young learners.
              </p>
              <p>
                What started as a humble initiative has, over the years, grown into a respected institution, known for academic excellence, strong values and a nurturing learning environment.
              </p>
              <p>
                With the support of our founders, dedicated educators, parents and the school community, <strong>Grandeur</strong> has continued to evolve, expanding its facilities, enriching its academic programs and creating opportunities for the all-round development of every child.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Saraswati Motto Scroll-Pin Section */}
      <SaraswatiMotto />

      {/* Rest of About Us Content: Mission/Vision, Values, Milestones */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 items-start">
          {/* Left Card — Our Vision */}
          <div className="bg-[#005A3C] text-white p-8 sm:p-12 rounded-[28px] shadow-xl relative overflow-hidden flex flex-col h-full">
            <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 backdrop-blur-sm">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-3xl font-bold font-serif mb-3 text-white">Our Vision</h3>
            <div className="w-16 h-1 bg-[#D9AF4A] mb-6 rounded-full" />
            <p className="text-white/95 leading-[1.65] text-lg sm:text-[19px] font-normal">
              To be a centre of academic excellence that empowers every learner with knowledge, values, creativity and global perspective, nurturing them to become responsible, compassionate and future-ready citizens.
            </p>
          </div>

          {/* Right Card — Our Mission */}
          <div className="bg-[#FCFCF8] text-[#252525] p-8 sm:p-12 rounded-[28px] shadow-xl border border-[#005A3C]/20 relative overflow-hidden flex flex-col h-full">
            <div className="w-14 h-14 rounded-2xl bg-[#005A3C]/10 text-[#005A3C] flex items-center justify-center mb-6">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-3xl font-bold font-serif mb-3 text-[#005A3C]">Our Mission</h3>
            <div className="w-16 h-1 bg-[#D9AF4A] mb-6 rounded-full" />
            <p className="text-[#252525] leading-[1.65] text-base sm:text-lg mb-8 font-normal">
              To deliver a holistic and value-based education that inspires learning, builds strong character and unlocks the unique potential of every student by:
            </p>

            <div className="space-y-4">
              {[
                "Providing a safe, inclusive and nurturing learning environment.",
                "Fostering critical thinking, creativity and a love for lifelong learning.",
                "Nurturing ethical values, discipline and leadership qualities.",
                "Encouraging participation in academics, arts, sports and life skills.",
                "Preparing students for higher education and a meaningful contribution to society."
              ].map((point, idx, arr) => (
                <div key={idx} className="flex items-start gap-3.5 pb-4 border-b border-slate-200/80 last:border-b-0 last:pb-0">
                  <div className="w-6 h-6 rounded-full bg-[#005A3C] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 fill-[#005A3C] text-white" />
                  </div>
                  <span className="text-slate-800 text-sm sm:text-[15px] font-medium leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Values Cards */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h3 className="text-3xl font-extrabold font-serif text-[#06432f]">Our Core Values</h3>
            <p className="text-slate-600 text-sm font-medium">The foundational principles that guide every aspect of life at Grandeaur School.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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

        {/* Milestones / History Timeline */}
        <div className="bg-white p-10 sm:p-14 rounded-3xl border border-[#d4b65d]/40 shadow-xl mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h3 className="text-3xl font-extrabold font-serif text-[#06432f]">Our Journey Through Time</h3>
            <p className="text-slate-600 text-sm font-medium">Key milestones in our 25-year history of educational distinction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-[#faf7f0] border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <span className="text-3xl font-serif font-extrabold text-[#990000] block mb-2">{m.year}</span>
                  <h4 className="text-lg font-bold text-[#06432f] mb-2">{m.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-[#06432f]">
                  <span>Milestone {idx + 1}</span>
                  <span className="w-2 h-2 rounded-full bg-[#990000]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Messages from Leadership */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-[#073F2E] to-[#04281c] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#D9A323] bg-[#D9A323]/20 px-3 py-1 rounded-full border border-[#D9A323]/30 inline-block mb-4">
                Chairman's Desk
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-3">Founder's Message</h3>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
                Read the inspiring vision and core philosophy of our Founder & Chairman, Dr. R. K. Sharma.
              </p>
            </div>
            <button
              onClick={() => { onNavigate('founder-message'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 bg-[#D9A323] hover:bg-[#c2911e] text-[#073F2E] font-bold px-6 py-3 rounded-full transition-colors w-fit cursor-pointer"
            >
              <span>Read Founder's Message</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#990000] to-[#750000] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#D9A323] bg-[#D9A323]/20 px-3 py-1 rounded-full border border-[#D9A323]/30 inline-block mb-4">
                Principal's Desk
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-3">Principal's Message</h3>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
                Explore the educational approach and nurturing philosophy from our Principal.
              </p>
            </div>
            <button
              onClick={() => { onNavigate('principal-message'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#990000] font-bold px-6 py-3 rounded-full transition-colors w-fit cursor-pointer"
            >
              <span>Read Principal's Message</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Our Leadership Section */}
      <LeadershipSection />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        /* Journey Section Styles */
        .gs-journey {
          width: 100%;
          position: relative;
          overflow: hidden;
          background: #FFF9F1;
          padding: 90px 5.5%;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .gs-journey-container {
          width: 100%;
          max-width: 1640px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          align-items: center;
          gap: 65px;
        }

        .gs-journey-content {
          position: relative;
          z-index: 2;
          padding: 10px 0;
        }

        .gs-journey-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(42px, 4.1vw, 68px);
          font-weight: 700;
          line-height: 1.18;
          letter-spacing: -2px;
          margin: 0;
          color: #124B30;
        }

        .gs-journey-title em {
          color: #A30F32;
          font-weight: 700;
          font-style: italic;
          white-space: nowrap;
        }

        .gs-gold-line {
          width: 95px;
          height: 5px;
          background: #D9AF4A;
          margin: 27px 0 35px;
          border-radius: 10px;
        }

        .gs-journey-description {
          max-width: 790px;
        }

        .gs-journey-description p {
          font-size: 18px;
          line-height: 1.85;
          color: #282828;
          font-weight: 400;
          margin: 0 0 24px;
        }

        .gs-journey-description strong {
          color: #A30F32;
          font-weight: 700;
        }

        .gs-journey-quote {
          position: relative;
          margin-top: 48px;
          padding: 17px 25px;
          background: #F9EFE5;
          border-radius: 0 18px 18px 0;
          border-left: 7px solid #A30F32;
          max-width: 760px;
        }

        .gs-journey-quote p {
          font-family: 'Playfair Display', serif;
          color: #124B30;
          font-size: 21px;
          font-weight: 600;
          font-style: italic;
          line-height: 1.55;
          margin: 0;
        }

        .gs-journey-visual {
          min-height: 650px;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .gs-arch-frame {
          position: absolute;
          width: 86%;
          height: 620px;
          right: 0;
          top: 0;
          border: 3px solid #D9AF4A;
          border-radius: 50% 50% 3% 3% / 40% 40% 3% 3%;
          overflow: hidden;
          background: #E9E0CE;
          z-index: 1;
        }

        .gs-school-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
        }

        .gs-students-frame {
          position: absolute;
          z-index: 4;
          width: 285px;
          height: 285px;
          left: 0;
          bottom: 0;
          border: 9px solid #fff;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 12px 35px rgba(25, 30, 20, 0.14);
          background: #eee;
        }

        .gs-students-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .gs-bottom-swoosh {
          position: absolute;
          z-index: 2;
          right: 0;
          bottom: -3px;
          width: 82%;
          height: 80px;
          border-bottom: 9px solid #A30F32;
          border-radius: 0 0 50% 12%;
          transform: rotate(-3deg);
          pointer-events: none;
        }

        .gs-bottom-swoosh::after {
          content: "";
          position: absolute;
          right: 0;
          bottom: 8px;
          width: 100%;
          height: 5px;
          background: #124B30;
          border-radius: 50%;
        }

        /* "Our Beginning" Sticky-Image Section Styles */
        .gs-beginning {
          width: 100%;
          position: relative;
          background: #FFF9F0;
          padding: 100px 5.5%;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .gs-beginning-container {
          width: 100%;
          max-width: 1640px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: flex-start;
        }

        .gs-beginning-sticky-wrapper {
          position: sticky;
          top: 120px;
        }

        .gs-historical-image-box {
          width: 100%;
          height: 540px;
          border-radius: 30px;
          border: 3px solid #E8B64D;
          overflow: hidden;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.08);
          background: #EAE3D2;
        }

        .gs-historical-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: sepia(0.25) contrast(1.05);
          display: block;
        }

        .gs-beginning-content {
          padding-top: 20px;
        }

        .gs-beginning-eyebrow-wrap {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .gs-eyebrow-line {
          width: 40px;
          height: 2px;
          background: #9F1534;
        }

        .gs-beginning-eyebrow {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 3.5px;
          color: #9F1534;
          text-transform: uppercase;
        }

        .gs-beginning-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(40px, 4vw, 60px);
          font-weight: 700;
          line-height: 1.18;
          margin: 0 0 28px 0;
        }

        .gs-title-green {
          color: #07512e;
        }

        .gs-title-burgundy {
          color: #9F1534;
        }

        .gs-beginning-paragraphs {
          max-width: 780px;
        }

        .gs-beginning-paragraphs p {
          font-size: 21px;
          line-height: 1.65;
          color: #202020;
          font-weight: 400;
          margin: 0 0 26px 0;
        }

        .gs-beginning-paragraphs strong {
          color: #07512e;
          font-weight: 600;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1100px) {
          .gs-journey-container {
            grid-template-columns: 1fr 0.9fr;
            gap: 35px;
          }
          .gs-journey-visual {
            min-height: 540px;
          }
          .gs-arch-frame {
            height: 500px;
          }
          .gs-students-frame {
            width: 210px;
            height: 210px;
          }

          .gs-beginning-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
          .gs-beginning-sticky-wrapper {
            position: relative;
            top: 0;
          }
          .gs-historical-image-box {
            height: 420px;
          }
          .gs-beginning-paragraphs p {
            font-size: 18px;
          }
        }

        @media (max-width: 767px) {
          .gs-journey {
            padding: 60px 22px;
          }
          .gs-journey-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .gs-journey-visual {
            min-height: 450px;
          }
          .gs-arch-frame {
            height: 410px;
          }
          .gs-students-frame {
            width: 165px;
            height: 165px;
          }

          .gs-beginning {
            padding: 60px 22px;
          }
          .gs-historical-image-box {
            height: 320px;
          }
          .gs-beginning-title {
            font-size: 38px;
          }
          .gs-beginning-paragraphs p {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}
