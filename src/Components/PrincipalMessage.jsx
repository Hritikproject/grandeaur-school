import { Quote } from 'lucide-react';
import principalImg from '../assets/principal.webp';

export default function PrincipalMessage() {
  return (
    <section className="py-12 sm:py-16 px-6 sm:px-8 bg-[#FFFAF4] relative overflow-hidden" id="principal-message">
      <div className="max-w-[1240px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">

          {/* Left Column: Principal Photo */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px]">
              <div className="absolute inset-0 bg-[#D9A323]/20 rounded-[22px] transform rotate-2 scale-[1.02] pointer-events-none" />
              <div className="relative rounded-[20px] overflow-hidden border-2 border-[#D9A323] shadow-2xl bg-[#f8f1e7]">
                <img
                  src={principalImg}
                  alt="Mrs. Anjali Sharma - Principal, Grandeaur School"
                  className="w-full h-[440px] sm:h-[500px] object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="md:col-span-7 flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 sm:gap-4 mb-3 text-[11px] sm:text-[14px] font-extrabold tracking-[2px] sm:tracking-[4px] text-[#A20D25] whitespace-nowrap overflow-x-auto py-1">
              <span className="w-8 sm:w-16 h-[2px] bg-[#A20D25] flex-shrink-0" />
              <span>FROM THE PRINCIPAL'S DESK</span>
              <span className="w-8 sm:w-16 h-[2px] bg-[#A20D25] flex-shrink-0" />
            </div>

            {/* Main Heading */}
            <h2 className="text-[32px] sm:text-[42px] font-serif font-bold tracking-tight leading-[1.15] mb-4">
              <span className="text-[#073F2E]">A Message from</span>{' '}
              <span className="text-[#A20D25] italic font-serif">Our Principal</span>
            </h2>

            {/* Golden Underline */}
            <div className="w-20 h-[3px] bg-[#D9A323] rounded-full mb-6" />

            {/* Quote Box */}
            <div className="relative bg-white/90 border border-[#f0dcd4] rounded-2xl p-6 sm:p-8 shadow-[0_10px_30px_rgba(73,30,22,0.06)] mb-6">
              <span className="absolute top-4 left-4 text-[#A20D25]/20 font-serif text-6xl leading-none select-none pointer-events-none">“</span>
              <p className="relative z-10 text-[#2C2522] text-[16px] sm:text-[18px] leading-[1.75] font-normal italic">
                “At Grandeaur School, we believe education goes beyond textbooks. Our aim is to nurture confident, compassionate and curious individuals who are prepared to thrive in a changing world. We provide a safe, inclusive and inspiring environment where every child can discover their strengths, pursue their passions and grow into a responsible global citizen.”
              </p>
              <span className="absolute bottom-1 right-6 text-[#A20D25]/20 font-serif text-6xl leading-none select-none pointer-events-none">”</span>
            </div>

            {/* Principal Name, Designation & Signature */}
            <div className="flex items-end justify-between mt-2 pl-2">
              <div>
                <h3 className="text-2xl sm:text-[28px] font-serif font-bold text-[#073F2E] mb-1">
                  Mrs. Anjali Sharma
                </h3>
                <p className="text-[13px] font-extrabold tracking-[2.5px] text-[#A20D25]">
                  PRINCIPAL
                </p>
              </div>

              {/* Signature Graphic */}
              <div className="opacity-80">
                <svg className="w-40 h-14 text-[#073F2E]" viewBox="0 0 200 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 45 C 30 20, 35 60, 50 35 C 60 20, 65 50, 80 30 C 95 10, 100 55, 120 30 C 135 15, 150 45, 175 25" />
                  <path d="M40 42 Q 60 55, 85 45 T 145 38" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
