import { Star } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    relation: 'Parent of Aarav Sharma (Class VII)',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    text: '“The school provides the perfect balance of academics, character building and co-curricular activities. We’ve seen a remarkable improvement in our child’s confidence and overall personality.”',
  },
  {
    id: 2,
    name: 'Neha Gupta',
    relation: 'Parent of Myra Gupta (Class V)',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    text: '“A warm, safe and encouraging environment where every child feels valued. The teachers are extremely supportive and truly care about each student’s growth.”',
  },
  {
    id: 3,
    name: 'Amit Verma',
    relation: 'Parent of Kabir Verma (Class IX)',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    text: '“The school’s focus on holistic development is truly commendable. Be it academics, sports or life skills, the opportunities here help students discover and build their unique strengths.”',
  },
  {
    id: 4,
    name: 'Priya Singh',
    relation: 'Parent of Ananya Singh (Class VIII)',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    text: '“Exceptional faculty and world-class infrastructure. The individual attention given to every student ensures they reach their highest academic and personal potential.”',
  },
  {
    id: 5,
    name: 'Vikram Malhotra',
    relation: 'Parent of Advait Malhotra (Class VI)',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    text: '“We are extremely glad we chose Grandeur School. The emphasis on values alongside modern education makes it stand apart from all other institutions.”',
  },
];

export default function ParentTestimonials() {
  const marqueeItems = [...testimonials, ...testimonials];
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let animationId;
    let scrollPos = 0;
    const speed = 0.8;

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

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="max-w-[1520px] mx-auto px-6">

        {/* SECTION HEADER */}
        <div className="testimonials-header">
          <div className="eyebrow">
            <span />
            PARENT TESTIMONIALS
            <span />
          </div>

          <h2>Voices of Our Parent Community</h2>

          <p>
            Hear from our parents about their experience with our school and the positive impact
            it has made on their child’s learning, growth and confidence.
          </p>
        </div>
      </div>

      {/* INFINITE MARQUEE TRACK */}
      <div
        className="marquee-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="marquee-track" ref={trackRef}>
          {marqueeItems.map((item, index) => (
            <div className="testimonial-card" key={`${item.id}-${index}`}>
              <div className="card-top">
                <div className="parent-avatar">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="parent-meta">
                  <h4>{item.name}</h4>
                  <p className="parent-relation">{item.relation}</p>
                  <div className="stars">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#E9AE24" color="#E9AE24" />
                    ))}
                  </div>
                </div>
                <div className="quote-icon">““</div>
              </div>

              <div className="card-divider" />

              <p className="testimonial-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-section {
          padding: 50px 0 60px;
          background: #FFFFFF;
          overflow: hidden;
          position: relative;
          font-family: "Plus Jakarta Sans", sans-serif;
        }

        .testimonials-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 35px;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          color: #155B3B;
          font-size: 13.5px;
          font-weight: 800;
          letter-spacing: 2.5px;
          margin-bottom: 16px;
          text-transform: uppercase;
        }

        .eyebrow span {
          width: 45px;
          height: 2px;
          background: #155B3B;
        }

        .testimonials-header h2 {
          font-family: 'Plus Jakarta Sans', Georgia, serif;
          font-size: clamp(34px, 4.2vw, 52px);
          font-weight: 700;
          color: #101E32;
          margin-bottom: 16px;
          letter-spacing: -1px;
        }

        .testimonials-header p {
          color: #55585C;
          font-size: 17px;
          line-height: 1.65;
          font-family: 'Inter', sans-serif;
        }

        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          position: relative;
          padding: 10px 0;
          -webkit-mask-image: linear-gradient(90deg, transparent, black 4%, black 96%, transparent);
          mask-image: linear-gradient(90deg, transparent, black 4%, black 96%, transparent);
        }

        .marquee-track {
          display: flex;
          width: max-content;
          gap: 30px;
          animation: scrollTestimonials 40s linear infinite;
        }

        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }

        @keyframes scrollTestimonials {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .testimonial-card {
          width: 420px;
          flex-shrink: 0;
          background: #FFFFFF;
          border: 1px solid #E1E7E3;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(16, 30, 50, 0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(16, 30, 50, 0.08);
          border-color: #155B3B;
        }

        .card-top {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          position: relative;
        }

        .parent-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          border: 2px solid #E1E7E3;
        }

        .parent-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .parent-meta {
          flex: 1;
        }

        .parent-meta h4 {
          font-size: 17px;
          font-weight: 700;
          color: #101E32;
          margin: 0 0 4px;
        }

        .parent-relation {
          font-size: 13px;
          color: #6B7280;
          margin: 0 0 8px;
          font-family: 'Inter', sans-serif;
        }

        .stars {
          display: flex;
          gap: 3px;
        }

        .quote-icon {
          font-size: 36px;
          font-family: Georgia, serif;
          color: #D1D5DB;
          line-height: 1;
          font-weight: 700;
          opacity: 0.6;
        }

        .card-divider {
          width: 100%;
          height: 1px;
          background: #E5E7EB;
          margin: 22px 0;
        }

        .testimonial-text {
          font-size: 15.5px;
          line-height: 1.7;
          color: #374151;
          font-family: 'Inter', sans-serif;
          margin: 0;
        }

        @media (max-width: 768px) {
          .testimonial-card {
            width: 330px;
            padding: 22px;
          }
          .testimonials-section {
            padding: 65px 0;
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
