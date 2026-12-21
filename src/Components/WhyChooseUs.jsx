import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Users, Sprout, Trophy, ShieldCheck, BookOpen } from 'lucide-react';
import schoolGirlImg from '../assets/preprimary.png'; // 19.png - cute girl in maroon uniform

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'Strong and future-ready learning foundations.',
  },
  {
    icon: Users,
    title: 'Experienced Educators',
    description: 'A passionate and dedicated teaching team.',
  },
  {
    icon: Sprout,
    title: 'Value-Based Education',
    description: 'Building character, empathy and responsible citizenship.',
  },
  {
    icon: Trophy,
    title: 'Holistic Development',
    description: 'Opportunities in academics, arts, sports and life skills.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Inclusive Campus',
    description: 'A secure, supportive and welcoming environment for all.',
  },
  {
    icon: BookOpen,
    title: 'Future Readiness',
    description: 'Equipping students with the skills and confidence to succeed globally.',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.why-header',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Cards staggered animation
      gsap.fromTo(
        '.why-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Right photo animation
      gsap.fromTo(
        '.why-photo-wrap',
        { opacity: 0, x: 60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      // Floating decorative circle
      gsap.to('.why-decor-circle', {
        y: -15,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 sm:px-8 bg-[#FFF9F1] relative overflow-hidden"
      id="why-choose-us"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#A50020]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1240px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">

          {/* Left Column: Content & 3x2 Card Grid */}
          <div className="lg:col-span-7 flex flex-col">

            {/* Header */}
            <div className="why-header mb-10">
              <div className="inline-flex items-center gap-4 mb-4 text-[13px] font-extrabold tracking-[4px] text-[#A50020]">
                <span className="w-12 h-[2px] bg-[#A50020]" />
                WHY CHOOSE GRANDEUR SCHOOL
                <span className="w-12 h-[2px] bg-[#A50020]" />
              </div>

              <h2 className="text-[36px] sm:text-[46px] font-serif font-bold tracking-tight leading-[1.15] mb-5">
                <span className="block text-[#064B38]">More Than Education,</span>
                <span className="block text-[#A50020] italic">A Foundation for Life</span>
              </h2>

              <p className="text-[#3A3330] text-[16px] sm:text-[18px] leading-relaxed max-w-2xl">
                A nurturing and future-focused learning environment that empowers students with knowledge, values, skills and confidence to thrive in life.
              </p>
            </div>

            {/* 3 Columns × 2 Rows Feature Cards Grid */}
            <div className="why-grid grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="why-card group relative bg-white/90 border border-[#f2e6dc] rounded-[22px] p-6 shadow-[0_8px_25px_rgba(6,75,56,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D9A329] hover:shadow-[0_14px_35px_rgba(217,163,41,0.12)] flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#A50020]/8 flex items-center justify-center text-[#A50020] mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#A50020] group-hover:text-white">
                      <IconComponent size={26} strokeWidth={1.8} />
                    </div>

                    <h3 className="text-[18px] font-serif font-bold text-[#064B38] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[#524B47] text-[13.5px] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-[#D9A329] rounded-full transition-all duration-300 group-hover:w-16" />
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Photo with Burgundy Arch/Circle Background */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="why-photo-wrap relative w-full max-w-[500px]">

              {/* Large Burgundy Decorative Background Shape */}
              <div className="why-decor-circle absolute -right-8 -top-8 w-[440px] h-[440px] rounded-full bg-[#A50020] border-4 border-[#D9A329]/40 shadow-2xl overflow-hidden hidden sm:block pointer-events-none opacity-95">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A50020] to-[#750015]" />
              </div>

              {/* Main Photograph Container */}
              <div className="relative rounded-[28px] overflow-hidden border-2 border-[#D9A323] shadow-2xl bg-[#fff] z-10 mx-auto max-w-[420px]">
                <img
                  src={schoolGirlImg}
                  alt="Grandeur School Student"
                  className="w-full h-[480px] sm:h-[540px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
