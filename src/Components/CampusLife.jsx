import { useEffect, useState } from "react";
import campusMain from "../assets/campus.webp";
import studentsImg from "../assets/students.webp";
import labImg from "../assets/lab.webp";
import sportsImg from "../assets/sports.webp";
import musicImg from "../assets/music.webp";
import stemImg from "../assets/stem.webp";

const campusItems = [
  {
    title: "Campus Overview",
    className: "campus-main",
    images: [
      campusMain,
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1400",
      "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=1400",
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1400",
    ],
  },
  {
    title: "Campus Grounds",
    images: [
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
    ],
  },
  {
    title: "Smart Classrooms",
    images: [
      studentsImg,
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900",
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900",
    ],
  },
  {
    title: "Library",
    images: [
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900",
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=900",
    ],
  },
  {
    title: "Science Laboratories",
    images: [
      labImg,
      stemImg,
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900",
    ],
  },
  {
    title: "Sports Facilities",
    images: [
      sportsImg,
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900",
    ],
  },
  {
    title: "Auditorium",
    images: [
      musicImg,
      "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900",
    ],
  },
  {
    title: "Computer Lab",
    images: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    ],
  },
];

function CampusCard({ item }) {
  const [activeImage, setActiveImage] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLoaded(false);
      setActiveImage((current) => (current + 1) % item.images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [item.images.length]);

  return (
    <article className={`campus-card ${item.className || ""}`}>
      {item.images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`${item.title} - photograph ${index + 1}`}
          className={`campus-image ${
            index === activeImage ? "active" : ""
          }`}
          loading="lazy"
          onLoad={() => {
            if (index === activeImage) setLoaded(true);
          }}
        />
      ))}

      <div className="campus-overlay" />

      <div className="campus-card-content">
        <span className="campus-card-title">{item.title}</span>
        <span className="campus-title-line" />
      </div>
    </article>
  );
}

export default function CampusFacilities() {
  return (
    <section className="campus-section" id="campus-life">
      <div className="campus-decoration" />

      <div className="campus-container">
        <div className="campus-heading">
          <div className="campus-eyebrow">
            <span />
            CAMPUS LIFE & FACILITIES
          </div>

          <h2>
            A World-Class Campus for{" "}
            <em>Holistic Learning</em>
          </h2>

          <p>
            Modern infrastructure, enriching spaces and a vibrant
            campus environment that supports academic excellence
            and overall growth.
          </p>
        </div>

        <div className="campus-grid">
          {campusItems.map((item) => (
            <CampusCard key={item.title} item={item} />
          ))}
        </div>
      </div>

      <style>{`
        .campus-section {
          position: relative;
          width: 100%;
          padding: 95px 0 105px;
          overflow: hidden;
          background: #faf7f0;
          color: #073e2d;
          font-family: "Plus Jakarta Sans", sans-serif;
        }

        .campus-container {
          width: min(94%, 1720px);
          margin: auto;
          position: relative;
          z-index: 2;
        }

        .campus-heading {
          margin-bottom: 32px;
          padding-left: 5px;
        }

        .campus-eyebrow {
          display: flex;
          align-items: center;
          gap: 18px;
          color: #790f28;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 1.2px;
          margin-bottom: 13px;
        }

        .campus-eyebrow span {
          display: block;
          width: 55px;
          height: 3px;
          background: #790f28;
        }

        .campus-heading h2 {
          font-size: clamp(34px, 4vw, 64px);
          font-weight: 800;
          line-height: 1.13;
          letter-spacing: -2.8px;
          margin: 0;
          color: #06432f;
          font-family: Georgia, serif;
        }

        .campus-heading h2 em {
          color: #800f2b;
          font-style: normal;
        }

        .campus-heading p {
          color: #52534f;
          font-size: clamp(14px, 1.3vw, 19px);
          line-height: 1.7;
          font-weight: 400;
          margin: 12px 0 0;
          max-width: 1050px;
        }

        .campus-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr 0.88fr 0.88fr;
          grid-template-rows: repeat(3, 190px);
          gap: 13px;
          margin-top: 30px;
        }

        .campus-card {
          position: relative;
          overflow: hidden;
          border-radius: 22px;
          border: 1.5px solid #d4b65d;
          background: #e9e4d9;
          isolation: isolate;
          box-shadow: 0 8px 25px rgba(31, 49, 35, 0.07);
          transition:
            box-shadow 0.4s ease,
            border-color 0.4s ease;
        }

        .campus-card:hover {
          box-shadow: 0 18px 40px rgba(20, 48, 32, 0.18);
          border-color: #a98a35;
          z-index: 3;
        }

        .campus-main {
          grid-column: 1;
          grid-row: 1 / 4;
        }

        .campus-card:nth-child(2) {
          grid-column: 2 / 4;
        }

        .campus-card:nth-child(3) {
          grid-column: 4;
        }

        .campus-card:nth-child(4) {
          grid-column: 2;
        }

        .campus-card:nth-child(5) {
          grid-column: 3;
        }

        .campus-card:nth-child(6) {
          grid-column: 4;
        }

        .campus-card:nth-child(7) {
          grid-column: 2 / 4;
        }

        .campus-card:nth-child(8) {
          grid-column: 4;
        }

        .campus-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transform: scale(1.08);
          transition:
            opacity 1s ease,
            transform 5s ease;
        }

        .campus-image.active {
          opacity: 1;
          transform: scale(1);
        }

        .campus-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            transparent 35%,
            rgba(0, 29, 19, 0.12) 55%,
            rgba(0, 35, 22, 0.88) 100%
          );
          pointer-events: none;
        }

        .campus-card-content {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 18px 22px 20px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          color: #fff;
          z-index: 2;
        }

        .campus-card-title {
          font-size: clamp(15px, 1.15vw, 19px);
          font-weight: 750;
          letter-spacing: -0.4px;
          text-shadow: 0 2px 8px rgba(0,0,0,.25);
          font-family: Georgia, serif;
        }

        .campus-title-line {
          display: block;
          width: 42px;
          height: 3px;
          border-radius: 5px;
          background: #dfbd56;
          transition: width 0.35s ease;
        }

        .campus-card:hover .campus-title-line {
          width: 75px;
        }

        .campus-decoration {
          position: absolute;
          top: -120px;
          right: -110px;
          width: 320px;
          height: 320px;
          border: 1px solid rgba(6, 67, 47, 0.07);
          border-radius: 50%;
          pointer-events: none;
        }

        /* Large screens */
        @media (min-width: 1600px) {
          .campus-grid {
            grid-template-rows: repeat(3, 220px);
            gap: 16px;
          }
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .campus-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: 360px repeat(3, 190px);
          }

          .campus-main {
            grid-column: 1 / 3;
            grid-row: 1;
          }

          .campus-card:nth-child(n) {
            grid-column: auto;
            grid-row: auto;
          }

          .campus-card:nth-child(2),
          .campus-card:nth-child(7) {
            grid-column: span 2;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .campus-section {
            padding: 65px 0;
          }

          .campus-container {
            width: 91%;
          }

          .campus-heading {
            margin-bottom: 24px;
          }

          .campus-heading h2 {
            font-size: 34px;
            letter-spacing: -1.5px;
            line-height: 1.18;
          }

          .campus-heading p {
            font-size: 14px;
            line-height: 1.7;
          }

          .campus-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 300px repeat(4, 170px);
            gap: 10px;
          }

          .campus-card:nth-child(n) {
            grid-column: auto;
            grid-row: auto;
          }

          .campus-main {
            grid-column: 1 / 3 !important;
            grid-row: 1 !important;
          }

          .campus-card:nth-child(2),
          .campus-card:nth-child(7) {
            grid-column: span 2 !important;
          }

          .campus-card {
            border-radius: 15px;
          }

          .campus-card-content {
            padding: 13px;
          }

          .campus-card-title {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .campus-image,
          .campus-card,
          .campus-title-line {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
