import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { HeroGallery } from "./HeroGallery";
import { gsap } from "gsap";

function RotatingBadge() {
  return (
    <div className="absolute right-12 top-24 z-20 hidden lg:flex items-center justify-center w-36 h-36 pointer-events-none">
      <div className="relative w-full h-full animate-[spin_20s_linear_infinite]">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
          <text className="text-[10px] font-bold uppercase tracking-[3px] fill-[#06432f]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            <textPath href="#circlePath" startOffset="0%">
              • ESTABLISHED 2006 • GRANDEAUR SCHOOL • EXCELLENCE
            </textPath>
          </text>
        </svg>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-[#990000] text-white flex items-center justify-center font-serif font-bold text-lg shadow-lg">
          G
        </div>
      </div>
    </div>
  );
}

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
  const heroTextRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % headings.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-element",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, heroTextRef);

    return () => ctx.revert();
  }, []);

  const current = headings[currentIndex];

  return (
    <section ref={heroTextRef} className="relative pt-36 pb-6 overflow-hidden bg-[#fbf8f5]">
      <RotatingBadge />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

        {/* Main Heading with Straight, Consistent Rotating Text */}
        <h1 className="hero-element font-black tracking-tight leading-[1.12] text-slate-900 mb-4 uppercase min-h-[120px] sm:min-h-[150px] flex flex-col items-center justify-center">
          <div key={currentIndex} className="hero-rotating-text">
            <span className="block text-slate-900 text-2xl sm:text-4xl lg:text-5xl">{current.title}</span>
            <span className="text-[#990000] italic font-black block mt-1 text-3xl sm:text-5xl lg:text-6xl">{current.highlight}</span>
          </div>
        </h1>

        {/* Description */}
        <p className="hero-element text-sm sm:text-lg text-slate-700 max-w-xl mx-auto font-medium leading-relaxed mb-6">
          An inspiring place to learn, discover new interests <br className="hidden sm:inline" />
          and build the confidence to shape tomorrow.
        </p>

        {/* Buttons */}
        <div className="hero-element flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onExplore}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#990000] hover:bg-[#800000] text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-[#990000]/25 text-sm transition-all duration-300 group"
          >
            <span>Explore Grandeaur</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <button
            onClick={onContact}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-900 font-bold px-7 py-3.5 rounded-full border border-slate-300 shadow-sm text-sm transition-all duration-300"
          >
            <span>Contact Us</span>
          </button>
        </div>

      </div>

      {/* Bottom Gallery */}
      <HeroGallery />

      <style>{`
        @keyframes slowFadeInSlide {
          0% { opacity: 0; transform: translateY(12px); filter: blur(4px); }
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
