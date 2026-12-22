import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, TrendingUp, Users, Trophy, FlaskConical, Award, Palette, Footprints } from 'lucide-react';
import topper1 from '../assets/preprimary.png';
import topper2 from '../assets/middle.png';
import topper3 from '../assets/senior.png';
import topper4 from '../assets/students.webp';
import topper5 from '../assets/campus.webp';
import trophyImg from '../assets/trophy.png';

gsap.registerPlugin(ScrollTrigger);

const toppers = [
  {
    name: 'Aditi Sharma',
    stream: 'Science Stream',
    score: '98.6%',
    rank: '1st',
    image: topper1,
  },
  {
    name: 'Rohan Mehta',
    stream: 'Commerce Stream',
    score: '97.8%',
    rank: '2nd',
    image: topper2,
  },
  {
    name: 'Ishita Rawat',
    stream: 'Humanities Stream',
    score: '97.2%',
    rank: '3rd',
    image: topper3,
  },
  {
    name: 'Arjun Singh',
    stream: 'Science Stream',
    score: '96.8%',
    rank: '4th',
    image: topper4,
  },
  {
    name: 'Meera Joshi',
    stream: 'Commerce Stream',
    score: '96.4%',
    rank: '5th',
    image: topper5,
  },
];

const achievements = [
  {
    icon: Trophy,
    title: 'Inter-School Championship',
    badge: 'Winner',
  },
  {
    icon: FlaskConical,
    title: 'State-Level Science Exhibition',
    badge: '1st Prize',
  },
  {
    icon: Users,
    title: 'National Debate Competition',
    badge: 'Finalists',
  },
  {
    icon: Palette,
    title: 'Art & Creative Fest',
    badge: 'Best School Award',
  },
  {
    icon: Footprints,
    title: 'District Sports Meet',
    badge: 'Overall Champion',
  },
];

export default function AcademicExcellence() {
  const sectionRef = useRef(null);
  const [transparentTrophy, setTransparentTrophy] = useState(trophyImg);
  const marqueeTrackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;
    let animationId;
    let scrollPos = 0;
    const speed = 0.7;

    function step() {
      if (!track) return;
      if (!isPaused) {
        scrollPos += speed;
        const halfWidth = track.scrollWidth / 2;
        if (scrollPos >= halfWidth) {
          scrollPos = 0;
        }
        track.style.transform = `translateX(-${scrollPos}px)`;
      }
      animationId = requestAnimationFrame(step);
    }

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  useEffect(() => {
    const img = new Image();
    img.src = trophyImg;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || 600;
      canvas.height = img.naturalHeight || 600;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (r > 230 && g > 230 && b > 230) {
          data[i + 3] = 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      setTransparentTrophy(canvas.toDataURL("image/png"));
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.fromTo(
          elem,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: elem,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="achievements-section" id="achievements">
      <div className="max-w-[1240px] mx-auto relative z-10">

        {/* TOP LAYOUT */}
        <div className="achievement-top">

          {/* LEFT INTRO */}
          <div className="intro reveal">
            <div className="eyebrow">
              <span />
              ACADEMIC EXCELLENCE & ACHIEVEMENTS
            </div>

            <h2>
              A Legacy of<br />
              <em>Academic Excellence</em>
            </h2>

            <p className="intro-description">
              Consistent results, outstanding achievements and a strong focus on overall learning have made Grandeur School a trusted choice for quality education.
            </p>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon"><GraduationCap size={28} /></div>
                <h3>98.6%</h3>
                <p>Highest Score</p>
                <small>Academic Year 2025</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon"><TrendingUp size={28} /></div>
                <h3>95%</h3>
                <p>Overall Result</p>
                <small>Grade X</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon"><Users size={28} /></div>
                <h3>93%</h3>
                <p>Overall Result</p>
                <small>Grade XII</small>
              </div>
            </div>
          </div>

          {/* RIGHT TOPPERS */}
          <div className="toppers-area reveal">
            <div className="topper-heading">
              <span className="laurel">❧</span>
              <h3>Our Toppers – Class XII (2025)</h3>
              <span className="laurel">❧</span>
            </div>

            <div
              className="marquee"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="marquee-track" ref={marqueeTrackRef}>
                {[...toppers, ...toppers].map((topper, index) => (
                  <div className="topper-card" key={`${topper.name}-${index}`}>
                    <div className="topper-photo">
                      <img src={topper.image} alt={topper.name} />
                      <div className="rank">
                        <strong>{topper.rank}</strong>
                        <span>RANK</span>
                      </div>
                    </div>
                    <div className="topper-info">
                      <div>
                        <h4>{topper.name}</h4>
                        <p>{topper.stream}</p>
                      </div>
                      <div className="score">{topper.score}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="achievement-bottom">

          {/* CROPPED TROPHY IMAGE WITH DYNAMIC TRANSPARENCY */}
          <div className="trophy-area reveal">
            <img src={transparentTrophy} alt="Grandeur School Championship Trophy" className="trophy-real-img" />
          </div>

          {/* RECENT ACHIEVEMENTS PANEL WITH GREEN BANNER HEADER */}
          <div className="recent-panel reveal">
            <div className="recent-header-banner">
              <div className="recent-header-inner">
                <Trophy size={18} className="text-[#F5D77F]" />
                <span>Recent Achievements</span>
              </div>
            </div>

            <div className="recent-grid">
              {achievements.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div className="recent-card" key={item.title}>
                    <div className="recent-icon-wrap">
                      <div className="laurel-ring">🌿</div>
                      <div className="recent-icon">
                        <IconComponent size={22} className="text-[#064B35]" />
                      </div>
                    </div>
                    <h4>{item.title}</h4>
                    <span className="recent-badge">{item.badge}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .achievements-section {
          padding: 55px 24px;
          background: #fffaf2;
          overflow: hidden;
          position: relative;
          font-family: inherit;
        }

        .achievement-top {
          display: grid;
          grid-template-columns: 0.88fr 1.35fr;
          gap: 45px;
          align-items: start;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 15px;
          color: #920d2c;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 23px;
        }

        .eyebrow span {
          width: 52px;
          height: 3px;
          background: #920d2c;
        }

        .intro h2 {
          font-family: Georgia, serif;
          font-size: clamp(34px, 3.8vw, 54px);
          line-height: 1.1;
          color: #064b35;
          margin-bottom: 20px;
        }

        .intro h2 em {
          color: #920d2c;
          font-style: normal;
        }

        .intro-description {
          color: #55534e;
          font-size: 16px;
          line-height: 1.7;
          margin-bottom: 30px;
          max-width: 520px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .stat-card {
          text-align: center;
          background: #fffdf8;
          border: 1px solid #eadab8;
          border-radius: 17px;
          padding: 19px 8px;
          box-shadow: 0 7px 22px rgba(70, 50, 15, 0.06);
        }

        .stat-icon {
          display: inline-flex;
          color: #064b35;
          margin-bottom: 8px;
        }

        .stat-card h3 {
          font-size: clamp(22px, 2.2vw, 32px);
          color: #920d2c;
          font-weight: 800;
          font-family: Georgia, serif;
        }

        .stat-card p {
          font-size: 12px;
          font-weight: 700;
          margin-top: 5px;
          color: #171b18;
        }

        .stat-card small {
          color: #777;
          font-size: 10px;
        }

        .toppers-area {
          min-width: 0;
          overflow: hidden;
        }

        .topper-heading {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .topper-heading h3 {
          font-family: Georgia, serif;
          color: #064b35;
          font-size: clamp(20px, 2vw, 27px);
          text-align: center;
        }

        .laurel {
          font-size: 32px;
          color: #dba936;
        }

        .marquee {
          overflow: hidden;
          width: 100%;
          padding: 5px 0 15px;
          -webkit-mask-image: linear-gradient(90deg, transparent, black 5%, black 95%, transparent);
          mask-image: linear-gradient(90deg, transparent, black 5%, black 95%, transparent);
        }

        .marquee-track {
          display: flex;
          width: max-content;
          gap: 19px;
          animation: scrollToppers 32s linear infinite;
        }

        .marquee:hover .marquee-track {
          animation-play-state: paused;
        }

        @keyframes scrollToppers {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .topper-card {
          width: 245px;
          flex-shrink: 0;
          overflow: hidden;
          border-radius: 19px;
          background: white;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
          position: relative;
        }

        .topper-photo {
          height: 290px;
          position: relative;
          overflow: hidden;
        }

        .topper-photo img {
          height: 100%;
          width: 100%;
          object-fit: cover;
          object-position: center top;
        }

        .rank {
          position: absolute;
          top: 13px;
          left: 13px;
          width: 62px;
          height: 65px;
          border-radius: 50%;
          background: linear-gradient(145deg, #ffe9a0, #c58d20);
          border: 3px solid #f8d66e;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 2;
          color: #271c09;
        }

        .rank strong {
          font-family: Georgia, serif;
          font-size: 20px;
          line-height: 1;
        }

        .rank span {
          background: #920d2c;
          color: white;
          padding: 2px 8px;
          font-size: 9px;
          font-weight: 800;
          margin-top: 2px;
          border-radius: 4px;
        }

        .topper-info {
          min-height: 75px;
          padding: 12px 14px;
          background: linear-gradient(120deg, #920d2c, #65051b);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .topper-info h4 {
          font-size: 15px;
          margin-bottom: 3px;
          font-weight: 700;
        }

        .topper-info p {
          font-size: 11.5px;
          opacity: 0.9;
        }

        .score {
          background: linear-gradient(135deg, #fff0a6, #e7b83e);
          color: #21190c;
          padding: 8px 10px;
          border-radius: 10px;
          font-size: 13.5px;
          font-weight: 800;
          white-space: nowrap;
        }

        .achievement-bottom {
          display: grid;
          grid-template-columns: 0.38fr 1fr;
          gap: 28px;
          margin-top: 50px;
          align-items: stretch;
        }

        .trophy-area {
          border-radius: 28px;
          overflow: visible;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: none;
        }

        .trophy-real-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        /* RECENT ACHIEVEMENTS PANEL WITH GREEN BANNER */
        .recent-panel {
          border: 1px solid #ead9b7;
          border-radius: 25px;
          background: #fffdf8;
          padding: 25px 30px 30px;
          box-shadow: 0 12px 35px rgba(69, 49, 17, 0.06);
          position: relative;
        }

        .recent-header-banner {
          display: flex;
          justify-content: center;
          margin-bottom: 25px;
        }

        .recent-header-inner {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #064b35;
          color: #fff;
          padding: 10px 28px;
          border-radius: 30px;
          font-family: Georgia, serif;
          font-size: 18px;
          font-weight: 700;
          box-shadow: 0 4px 15px rgba(6, 75, 53, 0.2);
          border: 1px solid #e7b83e;
        }

        .recent-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 15px;
        }

        .recent-card {
          background: #fff;
          border: 1px solid #f0e2cd;
          border-radius: 18px;
          padding: 18px 10px;
          text-align: center;
          box-shadow: 0 6px 18px rgba(6, 75, 56, 0.04);
          transition: 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
        }

        .recent-card:hover {
          transform: translateY(-5px);
          border-color: #dba936;
          box-shadow: 0 12px 25px rgba(219, 169, 54, 0.15);
        }

        .recent-icon-wrap {
          position: relative;
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          margin-bottom: 12px;
        }

        .laurel-ring {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 50px;
          opacity: 0.25;
          color: #dba936;
          pointer-events: none;
        }

        .recent-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: #f8efd9;
          border-radius: 50%;
          position: relative;
          z-index: 2;
        }

        .recent-card h4 {
          color: #173e2e;
          font-size: 13px;
          font-weight: 700;
          line-height: 1.35;
          margin-bottom: 12px;
          min-height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .recent-badge {
          display: inline-block;
          color: #fff;
          background: #920d2c;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.5px;
        }

        .reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1100px) {
          .achievement-bottom {
            grid-template-columns: 1fr;
          }
          .recent-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .achievement-top {
            grid-template-columns: 1fr;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-card:nth-child(3) {
            grid-column: span 2;
          }
          .recent-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .recent-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
