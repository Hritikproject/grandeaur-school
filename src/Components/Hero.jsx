import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PhotoGlobe3D } from "./PhotoGlobe3D";
import { gsap } from "gsap";

const headings = [
  {
    title: "WHERE LITTLE DREAMS BECOME",
    highlight: "BIG POSSIBILITIES",
  },
  {
    title: "EMPOWERING MINDS TO",
    highlight: "SHAPE TOMORROW",
  },
  {
    title: "BUILDING CHARACTER FOR",
    highlight: "LIFETIME SUCCESS",
  },
  {
    title: "DISCOVER PASSIONS &",
    highlight: "ACHIEVE EXCELLENCE",
  },
];

export function Hero({ onExplore, onContact }) {
  const heroRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(1); // default to "EMPOWERING MINDS TO / SHAPE TOMORROW"

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % headings.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-anim",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const current = headings[currentIndex];

  return (
    <section ref={heroRef} className="relative pt-32 pb-16 overflow-hidden bg-[#fbf8f5] font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[580px]">

          {/* Left Column: Heading, Description & CTAs */}
          <div className="lg:col-span-6 hero-anim space-y-6 text-left">

            {/* Dynamic Rotating Headings */}
            <h1 className="font-black tracking-tight leading-[1.08] uppercase min-h-[140px] sm:min-h-[160px] flex flex-col justify-center">
              <div key={currentIndex} className="hero-rotating-text">
                <span className="block text-[#073F2E] text-3xl sm:text-4xl lg:text-[46px] font-extrabold font-serif">
                  {current.title}
                </span>
                <span className="text-[#A20D25] italic font-serif font-black block mt-1 text-4xl sm:text-5xl lg:text-[56px]">
                  {current.highlight}
                </span>
              </div>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-xl font-medium">
              An inspiring place to learn, discover new interests and build the confidence to shape tomorrow.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onExplore}
                className="flex items-center justify-center gap-2 bg-[#A20D25] hover:bg-[#800000] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-[#A20D25]/25 text-sm transition-all duration-300 group cursor-pointer"
              >
                <span>Explore Grandeur</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onContact}
                className="flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-900 font-bold px-8 py-4 rounded-full border border-slate-300 shadow-sm text-sm transition-all duration-300 cursor-pointer"
              >
                <span>Contact Us</span>
              </button>
            </div>

          </div>

          {/* Right Column: 3D Rotating Photo Globe */}
          <div className="lg:col-span-6 hero-anim flex justify-center items-center relative">
            <PhotoGlobe3D />
          </div>

        </div>

        {/* Bottom Tagline with Red Lines */}
        <div className="mt-16 pt-8 flex items-center justify-center gap-6">
          <div className="hidden sm:block flex-1 h-[2px] bg-gradient-to-r from-transparent to-[#A20D25]/60 max-w-xs" />
          <span className="text-xs sm:text-sm font-extrabold tracking-[3.5px] uppercase text-[#25231F] text-center">
            A PLACE TO LEARN. A WORLD TO DISCOVER.
          </span>
          <div className="hidden sm:block flex-1 h-[2px] bg-gradient-to-l from-transparent to-[#A20D25]/60 max-w-xs" />
        </div>

      </div>

      <style>{`
        @keyframes slowFadeInSlide {
          0% { opacity: 0; transform: translateY(15px); filter: blur(4px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0px); }
        }
        .hero-rotating-text {
          animation: slowFadeInSlide 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          width: 100%;
        }
      `}</style>
    </section>
  );
}
