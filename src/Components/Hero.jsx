import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { HeroGallery } from "./HeroGallery";
import { PhotoGlobeView } from "./PhotoGlobeView";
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
    <section ref={heroTextRef} className="relative pt-28 pb-6 overflow-hidden bg-[#fbf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Grid: Left Text & Buttons, Right 3D Rotating Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <h1 className="hero-element font-black tracking-tight leading-[1.12] text-slate-900 mb-4 uppercase min-h-[120px] sm:min-h-[150px] flex flex-col justify-center">
              <div key={currentIndex} className="hero-rotating-text">
                <span className="block text-slate-900 text-2xl sm:text-4xl lg:text-5xl">{current.title}</span>
                <span className="text-[#990000] italic font-black block mt-1 text-3xl sm:text-5xl lg:text-6xl">{current.highlight}</span>
              </div>
            </h1>

            <p className="hero-element text-sm sm:text-lg text-slate-700 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed mb-6">
              An inspiring place to learn, discover new interests <br className="hidden sm:inline" />
              and build the confidence to shape tomorrow.
            </p>

            <div className="hero-element flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={onExplore}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#990000] text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-[#990000]/25 text-sm transition-transform active:scale-95"
              >
                <span>Explore Grandeaur</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onContact}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-slate-900 font-bold px-7 py-3.5 rounded-full border border-slate-300 shadow-sm text-sm transition-transform active:scale-95"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          {/* Right 3D Rotating Photo Globe */}
          <div className="lg:col-span-6 flex items-center justify-center relative">
            <div className="absolute w-72 h-72 bg-[#990000]/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <PhotoGlobeView />
          </div>

        </div>

      </div>

      {/* Bottom Gallery */}
      <div className="mt-8">
        <HeroGallery />
      </div>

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

