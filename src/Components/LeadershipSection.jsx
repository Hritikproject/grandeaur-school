import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, X, Award, BookOpen, User, CheckCircle2 } from "lucide-react";

export function LeadershipSection() {
  const scrollRef = useRef(null);
  const [selectedLeader, setSelectedLeader] = useState(null);

  const leaders = [
    {
      id: 1,
      name: "Mr. Rajeev Sharma",
      designation: "Principal",
      department: "Administration",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
      shortDescription: "Leading the school with a vision for academic excellence, strong values and all-round development.",
      fullBiography: "Mr. Rajeev Sharma brings over 25 years of distinguished leadership in premier educational institutions. He is passionate about fostering a progressive learning culture that balances academic rigor with character building, emotional well-being, and future readiness.",
      qualifications: "M.Sc. Physics, B.Ed., M.Ed. (Educational Leadership, Harvard Institute)",
      experience: "25+ Years in Education Management"
    },
    {
      id: 2,
      name: "Ms. Ananya Verma",
      designation: "Vice Principal",
      department: "Academics & Student Affairs",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
      shortDescription: "Supporting academic growth, student well-being and a positive learning environment.",
      fullBiography: "Ms. Ananya Verma is an accomplished educator dedicated to innovative pedagogy and inclusive student support systems. She oversees curriculum execution, faculty development, and pastoral care across all grade levels.",
      qualifications: "M.A. English Literature, B.Ed., PG Diploma in School Guidance",
      experience: "18+ Years in Teaching & Administration"
    },
    {
      id: 3,
      name: "Mr. Karan Mehta",
      designation: "Head – Science",
      department: "Science Department",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
      shortDescription: "Guiding scientific inquiry, innovation and a deep understanding of the world around us.",
      fullBiography: "Mr. Karan Mehta champions hands-on STEM learning and empirical investigation. Under his mentorship, student science projects have won accolades at national and international exhibitions.",
      qualifications: "M.Tech in Biotechnology, IISc Bangalore, B.Ed.",
      experience: "14+ Years in STEM Education"
    },
    {
      id: 4,
      name: "Ms. Priya Gupta",
      designation: "Head – Commerce",
      department: "Commerce Department",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
      shortDescription: "Building strong business acumen, financial literacy and real-world problem-solving skills.",
      fullBiography: "Ms. Priya Gupta bridges theoretical economics with practical financial literacy. She empowers young entrepreneurs and commerce scholars through interactive case studies and stock market simulations.",
      qualifications: "MBA (Finance), Chartered Accountant, B.Ed.",
      experience: "15+ Years in Commerce & Financial Education"
    },
    {
      id: 5,
      name: "Dr. Alok Bannerjee",
      designation: "Head – Humanities",
      department: "Humanities Department",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop",
      shortDescription: "Cultivating critical thinking, historical perspective and cultural appreciation.",
      fullBiography: "Dr. Alok Bannerjee is a published historian and educator who inspires students to explore sociology, world history, and civic responsibility with depth and empathy.",
      qualifications: "Ph.D. in History, JNU, M.A., B.Ed.",
      experience: "20+ Years in Academia"
    },
    {
      id: 6,
      name: "Ms. Neha Kapoor",
      designation: "Primary Coordinator",
      department: "Early Years & Primary",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
      shortDescription: "Nurturing young minds with joyful learning, foundational values and creativity.",
      fullBiography: "Ms. Neha Kapoor specializes in early childhood development, play-way methodologies, and joyful learning spaces that spark natural curiosity in young learners.",
      qualifications: "B.Sc. Child Development, Montessori Certified, B.Ed.",
      experience: "12+ Years in Primary Education"
    }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth > 1024 ? clientWidth / 2 : clientWidth;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="py-24 bg-[#FFF9F0] relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 sm:w-16 h-[2px] bg-[#A91520]" />
            <span className="text-xs sm:text-sm font-bold tracking-[3.5px] text-[#A91520] uppercase">
              OUR LEADERSHIP
            </span>
            <div className="w-12 sm:w-16 h-[2px] bg-[#A91520]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight leading-[1.15]">
            <span className="text-[#064D32]">The Leaders Who Guide</span>{" "}
            <span className="text-[#A91520]">Our School</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Meet our dedicated team of educators and administrators who inspire learning, uphold values and shape the holistic growth of every student.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative group">

          {/* Navigation Buttons */}
          <button
            onClick={() => scroll("left")}
            aria-label="Previous leader"
            className="absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-xl flex items-center justify-center text-[#064D32] hover:bg-[#064D32] hover:text-white transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => scroll("right")}
            aria-label="Next leader"
            className="absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-xl flex items-center justify-center text-[#064D32] hover:bg-[#064D32] hover:text-white transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Cards Track (No movement on hover) */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-8 pt-4 px-2 no-scrollbar"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {leaders.map((leader) => (
              <div
                key={leader.id}
                onClick={() => setSelectedLeader(leader)}
                className="snap-start shrink-0 w-[300px] sm:w-[320px] md:w-[340px] h-[460px] relative rounded-[28px] overflow-hidden border-2 border-[#EABF45]/60 shadow-xl cursor-pointer group/card"
              >
                {/* Teacher Portrait Image */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#043322] via-[#043322]/80 to-transparent opacity-95" />

                {/* Card Content at Bottom */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col justify-end text-white z-10">
                  {/* Gold Accent Line & Designation Badge */}
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-8 h-[2px] bg-[#EABF45]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#064D32] bg-[#EABF45] px-3 py-1 rounded-md shadow-sm">
                      {leader.designation}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-serif mb-2 text-white hover:text-[#EABF45] transition-colors">
                    {leader.name}
                  </h3>

                  <p className="text-white/85 text-xs sm:text-sm line-clamp-2 font-normal leading-relaxed">
                    {leader.shortDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-2.5 mt-8">
          <span className="w-8 h-2 rounded-full bg-[#064D32]" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-[#064D32] transition-colors cursor-pointer" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-[#064D32] transition-colors cursor-pointer" />
        </div>

      </div>

      {/* Leader Profile Modal Popup */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FFF9F0] text-[#064D32] rounded-[32px] max-w-2xl w-full p-6 sm:p-10 relative shadow-2xl border-2 border-[#EABF45]/50 max-h-[90vh] overflow-y-auto">

            {/* Close Button */}
            <button
              onClick={() => setSelectedLeader(null)}
              aria-label="Close profile"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-200/80 hover:bg-[#A91520] hover:text-white flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-8">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-3 border-[#EABF45] shadow-lg shrink-0">
                <img
                  src={selectedLeader.image}
                  alt={selectedLeader.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center sm:text-left space-y-2">
                <span className="inline-block px-3 py-1 rounded-md bg-[#064D32] text-[#EABF45] text-xs font-bold uppercase tracking-wider">
                  {selectedLeader.designation}
                </span>
                <h3 className="text-3xl font-bold font-serif text-[#064D32]">
                  {selectedLeader.name}
                </h3>
                <p className="text-sm font-semibold text-slate-600">
                  Department: <span className="text-[#A91520]">{selectedLeader.department}</span>
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-2 pt-1 text-xs text-slate-500">
                  <Award className="w-4 h-4 text-[#EABF45]" />
                  <span>{selectedLeader.experience}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 text-slate-700">
              <div>
                <h4 className="text-lg font-bold font-serif text-[#064D32] mb-2">Biography</h4>
                <p className="text-base leading-relaxed text-slate-700">
                  {selectedLeader.fullBiography}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h4 className="text-sm font-bold uppercase tracking-wide text-[#064D32] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#A91520]" />
                  <span>Qualifications & Credentials</span>
                </h4>
                <p className="text-sm font-medium text-slate-800">
                  {selectedLeader.qualifications}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedLeader(null)}
                className="px-6 py-2.5 rounded-full bg-[#064D32] text-white font-bold text-sm hover:bg-[#043322] transition-colors cursor-pointer"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
