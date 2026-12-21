import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search, Play, ChevronDown, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import campus from './assets/campus.webp';
import students from './assets/students.webp';
import sports from './assets/sports.webp';
import lab from './assets/lab.webp';
import GrandeaurFooter from './Components/Footer';
import PrincipalMessage from './Components/PrincipalMessage';
import AcademicJourney from './Components/AcademicJourney';
import WhyChooseUs from './Components/WhyChooseUs';
import CampusLife from './Components/CampusLife';
import AcademicExcellence from './Components/AcademicExcellence';
import ParentTestimonials from './Components/ParentTestimonials';
import { Hero } from './Components/Hero';
import { AboutUsPage } from './Components/AboutUsPage';
import { AcademicJourneyPage } from './Components/AcademicJourneyPage';
import EarlyYearsPage from './Components/EarlyYearsPage';
import PrimaryPage from './Components/PrimaryPage';
import MiddleSchoolPage from './Components/MiddleSchoolPage';
import SecondaryPage from './Components/SecondaryPage';
import CurriculumPage from './Components/CurriculumPage';
import AcademicCalendarPage from './Components/AcademicCalendarPage';
import { InfrastructurePage } from './Components/InfrastructurePage';
import { GalleryPage } from './Components/GalleryPage';
import { AdmissionInfoPage } from './Components/AdmissionInfoPage';
import { FeeStructurePage } from './Components/FeeStructurePage';
import { CampusTourPage } from './Components/CampusTourPage';
import { FaqPage } from './Components/FaqPage';
import { ContactPage } from './Components/ContactPage';
import { FounderMessagePage } from './Components/FounderMessagePage';
import { PrincipalMessagePage } from './Components/PrincipalMessagePage';
import { Navbar } from './Components/Navbar';

gsap.registerPlugin(ScrollTrigger);

const statistics = [
  { number: 3500, suffix: '+', label: 'Students', icon: 'students' },
  { number: 200, suffix: '+', label: 'Experienced Educators', icon: 'educators' },
  { number: 50, suffix: '+', label: 'Awards & Accolades', icon: 'award' },
  { number: 25, suffix: '+', label: 'Years of Excellence', icon: 'calendar' },
];

function Icon({ type, className = '' }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const icons = {
    cap: (
      <>
        <path d="m2 10 10-6 10 6-10 6-10-6Z" />
        <path d="M6 12.5v5c3.5 2.5 8.5 2.5 12 0v-5" />
        <path d="M22 10v6" />
        <path d="M20.5 18h3" />
      </>
    ),
    care: (
      <>
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
        <path d="M4 11a3 3 0 1 0 0-6" />
        <path d="M2 19c0-2 1-3.5 3-4" />
        <path d="M20 11a3 3 0 1 0 0-6" />
        <path d="M22 19c0-2-1-3.5-3-4" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
        <path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 20 5v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3Z" />
        <path d="m12 7 1.5 3 3.5.5-2.5 2.5.6 3.5-3.1-1.7-3.1 1.7.6-3.5-2.5-2.5 3.5-.5L12 7Z" />
      </>
    ),
    students: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2.5 20c0-4 2.5-6 6.5-6s6.5 2 6.5 6" />
        <path d="M15 15c3.5-.5 6.5 1.5 6.5 5" />
      </>
    ),
    educators: (
      <>
        <path d="m2 9 10-6 10 6-10 6-10-6Z" />
        <path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5" />
        <path d="M22 9v7" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="m8 13-2 9 6-3 6 3-2-9" />
        <path d="m12 5 1 2h2l-1.5 1.5.5 2-2-1-2 1 .5-2L9 7h2l1-2Z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 2v6M17 2v6M3 10h18M7 14h3M7 17h3M14 14h3" />
      </>
    ),
  };

  return (
    <svg className={className} viewBox="0 0 24 24" {...common} aria-hidden="true">
      {icons[type]}
    </svg>
  );
}

function SchoolIllustration() {
  return (
    <svg className="school-illustration" viewBox="0 0 360 230" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" opacity=".55">
        <path d="M35 205V92l90-45 90 45v113" />
        <path d="M125 47V25l20-12 20 12v32" />
        <path d="M25 205h210M43 92h164M60 92v113M105 92v113M150 92v113M195 92v113" />
        <path d="M80 113h20v28H80zM125 113h20v28h-20zM170 113h20v28h-20z" />
        <path d="M113 205v-43h25v43" />
        <path d="M0 205h280M240 205l30-55 30 55M270 150v-20" />
        <path d="M20 205v-35l-12 12M250 205v-25l12 12" />
        <path d="M285 205v-70m-15 15 15-20 15 20" />
        <path d="M280 135c-18-12-20-27-8-37 15 2 20 16 8 37ZM290 133c18-12 20-27 8-37-15 2-20 16-8 37Z" />
      </g>
      <path d="M135 27h20v20h-20z" stroke="currentColor" />
      <text x="145" y="41" textAnchor="middle" fontSize="11" fill="currentColor">G</text>
    </svg>
  );
}

const features = [
  {
    icon: 'cap',
    title: 'Purposeful Learning',
    description: 'A well-structured curriculum that builds deep understanding, curiosity and real-world skills.',
  },
  {
    icon: 'care',
    title: 'Personalised Care & Guidance',
    description: 'A safe, supportive environment with individual attention, mentorship and pastoral care.',
  },
  {
    icon: 'compass',
    title: 'Opportunity to Explore',
    description: 'A wide range of co-curricular and experiential opportunities to discover interests and talents.',
  },
  {
    icon: 'shield',
    title: 'Values for Life',
    description: 'Instilling discipline, integrity, responsibility and empathy to shape strong character.',
  },
];

function DifferenceSection({ onNavigateToAbout }) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll('.stat-number').forEach((element) => {
        const target = Number(element.dataset.value);
        gsap.fromTo(
          element,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: '.stats-bar',
              start: 'top 95%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const renderWords = (text, highlight = false) =>
    text.split(' ').map((word, index) => (
      <span className="word-mask" key={`${word}-${index}`}>
        <span className={`reveal-word ${highlight ? 'heading-highlight' : ''}`}>
          {word}&nbsp;
        </span>
      </span>
    ));

  return (
    <section className="difference-section" id="about">
      <div className="decor-circle decor-circle-one" />
      <div className="decor-circle decor-circle-two" />

      <div className="difference-container">
        <div className="difference-grid">
          <div className="difference-content">
            <div className="section-eyebrow text-reveal">
              <span />
              THE GRANDEAUR DIFFERENCE
              <span />
            </div>

            <h2 className="difference-heading">
              <span className="heading-line">{renderWords('A Holistic Education')}</span>
              <span className="heading-line">{renderWords('That Builds')}</span>
              <span className="heading-line">{renderWords('Confident Learners,')}</span>
              <span className="heading-line">{renderWords('Kind Leaders &', true)}</span>
              <span className="heading-line">{renderWords('Responsible Citizens.', true)}</span>
            </h2>

            <p className="difference-description text-reveal">
              At Grandeaur, we nurture every child with a balance of academic
              excellence, life skills and strong values, helping them grow into
              confident, compassionate and future-ready individuals.
            </p>

            <div className="difference-actions text-reveal">
              <button
                onClick={() => { onNavigateToAbout(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hero-button primary-button cursor-pointer"
              >
                Know More About Us <ArrowUpRight size={18} />
              </button>
              <a href="#story" className="hero-button story-button">
                <span className="play-icon"><Play size={12} fill="currentColor" /></span>
                Watch Our Story
              </a>
            </div>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">
                  <Icon type={feature.icon} />
                </div>
                <div className="feature-information">
                  <h3>{feature.title}</h3>
                  <span className="feature-underline" />
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="stats-bar">
          {statistics.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <Icon type={stat.icon} className="stat-icon" />
              <div className="stat-copy">
                <strong className="stat-number" data-value={stat.number}>0</strong>
                <span>{stat.suffix} {stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SchoolIllustration />
      <div className="bottom-wave" />
    </section>
  );
}

export default function App() {
  const root = useRef(null);
  const validPages = [
    'home', 'about', 'founder-message', 'principal-message', 'academics', 'early-years', 'primary', 'middle',
    'secondary', 'curriculum', 'academic-calendar', 'infrastructure',
    'gallery', 'admission-info', 'fee-structure', 'campus-tour', 'faq', 'contact'
  ];

  const [activePage, setActivePage] = useState(() => {
    const path = window.location.pathname.replace(/^\/+/, '').split('/')[0] || 'home';
    return validPages.includes(path) ? path : 'home';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\/+/, '').split('/')[0] || 'home';
      if (validPages.includes(path)) {
        setActivePage(path);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page) => {
    setActivePage(page);
    const newPath = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({}, '', newPath);
  };

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    window.lenis = lenis;
    let rafId;
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.to('.orbit-left', { rotation: 360, duration: 32, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.orbit-right', { rotation: -360, duration: 38, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    }, root);

    return () => { delete window.lenis; ctx.revert(); cancelAnimationFrame(rafId); lenis.destroy(); };
  }, []);

  return (
    <main ref={root} className="page-shell">
      <Navbar
        onOpenAdmissions={() => { handleNavigate('campus-tour'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {activePage === 'home' ? (
        <>
          <Hero
            onExplore={() => { handleNavigate('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            onContact={() => { handleNavigate('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          />
          <DifferenceSection onNavigateToAbout={() => handleNavigate('about')} />
          <PrincipalMessage />
          <WhyChooseUs />
          <AcademicJourney />
          <AcademicExcellence />
          <CampusLife />
          <ParentTestimonials />
        </>
      ) : activePage === 'about' ? (
        <AboutUsPage onNavigate={handleNavigate} />
      ) : activePage === 'founder-message' ? (
        <FounderMessagePage onNavigate={handleNavigate} />
      ) : activePage === 'principal-message' ? (
        <PrincipalMessagePage onNavigate={handleNavigate} />
      ) : activePage === 'early-years' ? (
        <EarlyYearsPage onNavigate={handleNavigate} />
      ) : activePage === 'primary' ? (
        <PrimaryPage onNavigate={handleNavigate} />
      ) : activePage === 'middle' ? (
        <MiddleSchoolPage onNavigate={handleNavigate} />
      ) : activePage === 'secondary' ? (
        <SecondaryPage onNavigate={handleNavigate} />
      ) : activePage === 'curriculum' ? (
        <CurriculumPage onNavigate={handleNavigate} />
      ) : activePage === 'academic-calendar' ? (
        <AcademicCalendarPage onNavigate={handleNavigate} />
      ) : activePage === 'infrastructure' ? (
        <InfrastructurePage onNavigate={handleNavigate} />
      ) : activePage === 'gallery' ? (
        <GalleryPage onNavigate={handleNavigate} />
      ) : activePage === 'admission-info' ? (
        <AdmissionInfoPage onNavigate={handleNavigate} />
      ) : activePage === 'fee-structure' ? (
        <FeeStructurePage onNavigate={handleNavigate} />
      ) : activePage === 'campus-tour' ? (
        <CampusTourPage onNavigate={handleNavigate} />
      ) : activePage === 'faq' ? (
        <FaqPage onNavigate={handleNavigate} />
      ) : activePage === 'contact' ? (
        <ContactPage onNavigate={handleNavigate} />
      ) : (
        <AcademicJourneyPage onNavigate={handleNavigate} />
      )}

      <GrandeaurFooter
        onNavigate={handleNavigate}
        onOpenAdmissions={() => { handleNavigate('campus-tour'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      />
    </main>
  );
}
