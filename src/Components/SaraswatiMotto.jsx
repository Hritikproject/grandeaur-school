import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import saraswatiImg from "../assets/saraswati.webp";

gsap.registerPlugin(ScrollTrigger);

export function SaraswatiMotto() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        {
          backgroundPosition: "center 30%",
        },
        {
          backgroundPosition: "center 55%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="saraswati-section" ref={sectionRef}>
      {/* Background image centered */}
      <div
        className="saraswati-background"
        ref={bgRef}
        style={{ backgroundImage: `url(${saraswatiImg})` }}
      />

      <div className="saraswati-overlay" />

      <div className="saraswati-content">
        <h2 className="sanskrit-motto">
          सा विद्या या विमुक्तये॥
        </h2>

        <div className="motto-divider" />

        <p className="motto-meaning">
          True knowledge is that which leads to liberation.
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

        .saraswati-section {
          position: relative;
          width: 100%;
          height: 52vh;
          min-height: 350px;
          max-height: 440px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
          background: #fff6e9;
        }

        /* Background image */
        .saraswati-background {
          position: absolute;
          inset: -20%;
          z-index: -2;
          background-size: cover;
          background-position: center 30%;
          background-repeat: no-repeat;
          will-change: background-position;
        }

        /* Soft overlay for readable typography */
        .saraswati-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            180deg,
            rgba(255, 247, 232, 0.35) 0%,
            rgba(255, 247, 232, 0.65) 50%,
            rgba(255, 247, 232, 0.9) 100%
          );
        }

        .saraswati-content {
          position: relative;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          padding: 15px 20px;
          will-change: transform, opacity;
        }

        .sanskrit-motto {
          margin: 0;
          color: #07512e;
          font-family: "Noto Serif Devanagari", serif;
          font-size: clamp(26px, 3.8vw, 52px);
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: 0;
        }

        .motto-divider {
          width: 90px;
          height: 3px;
          background: #dcae32;
          margin: 12px auto;
          border-radius: 10px;
        }

        .motto-meaning {
          margin: 0;
          color: #24211e;
          font-family: "Plus Jakarta Sans", sans-serif;
          font-size: clamp(13px, 1.4vw, 18px);
          font-weight: 500;
          line-height: 1.4;
          font-style: normal;
        }

        /* Tablet */
        @media (max-width: 768px) {
          .saraswati-section {
            height: 45vh;
            min-height: 310px;
            max-height: 380px;
          }

          .saraswati-content {
            width: 94%;
            padding: 12px 10px;
          }

          .sanskrit-motto {
            font-size: clamp(22px, 5vw, 36px);
            line-height: 1.35;
          }

          .motto-divider {
            width: 70px;
            margin: 8px auto;
          }

          .motto-meaning {
            font-size: 13px;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .saraswati-section {
            height: 40vh;
            min-height: 280px;
            max-height: 340px;
          }

          .sanskrit-motto {
            font-size: 20px;
            line-height: 1.4;
          }

          .motto-meaning {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}
