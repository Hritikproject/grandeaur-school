import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import preprimaryImg from '../assets/preprimary.png';
import primaryImg from '../assets/primary.webp';
import middleImg from '../assets/middle.png';
import seniorImg from '../assets/senior.png';

const programs = [
  {
    title: 'Pre-Primary',
    description: 'A joyful and nurturing beginning that sparks curiosity, creativity and a love for learning.',
    image: preprimaryImg,
  },
  {
    title: 'Primary School',
    description: 'Building strong academic foundations while developing confidence, discipline and social values.',
    image: primaryImg,
  },
  {
    title: 'Middle School',
    description: 'A stage of exploration and growth, where students discover their interests and build real-world skills.',
    image: middleImg,
  },
  {
    title: 'Senior Secondary',
    description: 'Focused and future-ready learning that prepares students for higher education, careers and life beyond school.',
    image: seniorImg,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 65, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

export default function AcademicJourney() {
  return (
    <section className="py-12 sm:py-16 px-6 sm:px-8 bg-[#FFF9F2] relative overflow-hidden" id="academics">
      <div className="max-w-[1240px] mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-4 mb-4 text-[13px] font-extrabold tracking-[4px] text-[#A20D2A]">
            <span className="w-12 h-[2px] bg-[#A20D2A]" />
            OUR ACADEMIC JOURNEY
            <span className="w-12 h-[2px] bg-[#A20D2A]" />
          </div>

          <h2 className="text-[36px] sm:text-[48px] font-serif font-bold tracking-tight leading-[1.15] mb-4">
            <span className="text-[#064B36]">A Structured Path for</span>{' '}
            <span className="text-[#A20D2A] italic">Every Learner</span>
          </h2>

          <p className="text-[#4A433F] text-[16px] sm:text-[18px] leading-relaxed">
            A comprehensive and age-appropriate learning journey that nurtures curiosity, builds strong foundations and prepares students for future success.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {programs.map((prog, index) => (
            <motion.article
              key={prog.title}
              variants={cardVariants}
              className="group relative h-[480px] rounded-[28px] overflow-hidden shadow-2xl flex flex-col justify-end p-7 transition-all duration-500 hover:-translate-y-2 bg-[#1a1715]"
            >
              {/* Background Image with Zoom */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Dark Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 transition-opacity duration-500 group-hover:from-black/98" />

              {/* Top-Right Arrow Button */}
              <div className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/40 flex items-center justify-center text-white bg-black/30 backdrop-blur-sm transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#A20D2A] group-hover:border-[#A20D2A]">
                <ArrowUpRight size={20} strokeWidth={2.2} />
              </div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col">
                <div className="w-12 h-[3px] bg-[#F2C500] rounded-full mb-3" />
                <h3 className="text-[26px] font-serif font-bold text-white mb-2 leading-tight">
                  {prog.title}
                </h3>
                <p className="text-white/85 text-[14px] sm:text-[15px] leading-relaxed font-normal">
                  {prog.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
