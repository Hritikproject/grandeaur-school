import React from "react";
import campus from "../assets/campus.webp";
import students from "../assets/students.webp";
import sports from "../assets/sports.webp";
import lab from "../assets/lab.webp";

const baseSlides = [
  { src: campus, alt: 'Grandeaur School campus', className: 'photo-campus' },
  { src: students, alt: 'Students learning together', className: 'photo-students' },
  { src: sports, alt: 'Students playing football', className: 'photo-sports' },
  { src: lab, alt: 'Student exploring science in a laboratory', className: 'photo-lab' },
];

const slides = [...baseSlides, ...baseSlides, ...baseSlides, ...baseSlides];

export function HeroGallery() {
  return (
    <div className="gallery-wrap">
      <div className="photo-gallery-marquee">
        <div className="photo-marquee-track">
          {slides.map((item, index) => {
            const cardIndex = index % baseSlides.length;
            return (
              <article className={`photo-card ${item.className}`} key={`${item.alt}-${index}`}>
                <img src={item.src} alt={item.alt} />
                <span className="photo-number">0{cardIndex + 1}</span>
              </article>
            );
          })}
        </div>
      </div>
      <div className="gallery-controls">
        <span className="gallery-caption">A PLACE TO LEARN. A WORLD TO DISCOVER.</span>
      </div>

      <style>{`
        .gallery-wrap {
          width: 100%;
          margin-top: 20px;
          position: relative;
          z-index: 3;
          overflow: hidden;
        }

        .photo-gallery-marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
          padding: 4px 0;
          height: 240px;
          display: flex;
          align-items: flex-end;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .photo-marquee-track {
          display: flex;
          align-items: flex-end;
          gap: 16px;
          width: max-content;
          animation: marqueeScroll 25s linear infinite;
          will-change: transform;
        }

        .photo-gallery-marquee:hover .photo-marquee-track {
          animation-play-state: paused;
        }

        .photo-card {
          position: relative;
          width: 250px;
          flex: 0 0 250px;
          overflow: hidden;
          isolation: isolate;
          box-shadow: none;
          background: transparent;
        }

        .photo-marquee-track .photo-card:nth-child(4n+1) {
          height: 210px;
          border-radius: 28px 28px 0 0;
        }
        .photo-marquee-track .photo-card:nth-child(4n+2) {
          height: 185px;
          border-radius: 26px 32px 0 0;
        }
        .photo-marquee-track .photo-card:nth-child(4n+3) {
          height: 198px;
          border-radius: 32px 26px 0 0;
        }
        .photo-marquee-track .photo-card:nth-child(4n+4) {
          height: 210px;
          border-radius: 26px 28px 0 0;
        }

        .photo-card img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .photo-campus img {
          object-position: center 54%;
        }
        .photo-students img {
          object-position: center 38%;
        }
        .photo-sports img {
          object-position: center 45%;
        }
        .photo-lab img {
          object-position: center 45%;
        }

        .photo-number {
          position: absolute;
          right: 12px;
          bottom: 10px;
          color: white;
          font-size: 10px;
          letter-spacing: 1px;
          font-weight: 700;
          text-shadow: 0 1px 4px rgba(0,0,0,0.6);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .photo-card:hover .photo-number {
          opacity: 1;
        }

        .gallery-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 8px 4px 0;
        }

        .gallery-caption {
          font-size: 9px;
          letter-spacing: 2.5px;
          font-weight: 800;
          color: #7a6c62;
          font-family: "Plus Jakarta Sans", sans-serif;
          text-align: center;
        }

        @media (max-width: 768px) {
          .photo-gallery-marquee {
            height: 190px;
          }
          .photo-marquee-track {
            gap: 14px;
          }
          .photo-card {
            width: 175px;
            flex: 0 0 175px;
          }
          .photo-marquee-track .photo-card:nth-child(n) {
            height: 165px;
            border-radius: 22px 22px 0 0;
          }
        }
      `}</style>
    </div>
  );
}
