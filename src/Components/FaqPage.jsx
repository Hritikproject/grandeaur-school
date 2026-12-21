import React, { useState } from 'react';
import { Home, HelpCircle, Phone, Mail, MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import campusImg from '../assets/campus.webp';
import '../styles/FaqPage.css';

const categories = [
  "All Questions",
  "Admission",
  "Academics",
  "Fees & Payment",
  "Transport",
  "Facilities",
  "Student Life"
];

const faqs = [
  {
    category: "Admission",
    q: "When do admissions for the next academic session begin?",
    a: "Admissions for the academic session 2027–28 will begin in October 2026. You can apply online through our website or visit the school admissions office for assistance."
  },
  {
    category: "Admission",
    q: "What is the age criteria for admission?",
    a: "Age eligibility depends on the class applied for and the applicable school admission guidelines (e.g., 3+ years for Nursery, 4+ years for LKG, etc.). Parents should contact the admissions office for detailed confirmation."
  },
  {
    category: "Admission",
    q: "What documents are required at the time of admission?",
    a: "Parents need to submit the completed admission form, birth certificate, previous school report card where applicable, transfer certificate where applicable, identity details, and passport-size photographs."
  },
  {
    category: "Admission",
    q: "Is there an entrance test or interaction for admission?",
    a: "An interaction or assessment may be conducted depending on the class level and the school's admission policy to understand the child's readiness."
  },
  {
    category: "Admission",
    q: "Can I schedule a campus visit before applying?",
    a: "Yes! We warmly invite parents and prospective students to book a campus tour through our website or contact our admissions desk to schedule a personalized visit."
  },
  {
    category: "Admission",
    q: "Do you provide admission for mid-session (during the year)?",
    a: "Mid-session admissions are subject to seat availability and applicable transfer documentation. Please reach out to our admissions team to check current vacancy status."
  },
  {
    category: "Academics",
    q: "Which curriculum does Grandeur School follow?",
    a: "Grandeur School follows the CBSE curriculum, offering a robust, holistic, and balanced educational foundation combined with innovative experiential learning."
  },
  {
    category: "Academics",
    q: "What is the student-to-teacher ratio in classrooms?",
    a: "We maintain an optimal student-to-teacher ratio to ensure personalized attention, mentorship, and effective interactive learning for every child."
  },
  {
    category: "Fees & Payment",
    q: "How can tuition and admission fees be paid?",
    a: "Fees can be paid securely online via net banking, UPI, credit/debit cards, or through demand draft/cheque payable at the school accounts office."
  },
  {
    category: "Fees & Payment",
    q: "Are fee installments available?",
    a: "Yes, the school offers structured quarterly fee payment installments to make fee payments convenient for parents."
  },
  {
    category: "Transport",
    q: "Is school bus transport available across the city?",
    a: "Yes, our safe and GPS-enabled bus fleet covers major routes across Dehradun with trained attendants and live tracking for parent peace of mind."
  },
  {
    category: "Facilities",
    q: "What sports and extracurricular facilities are available?",
    a: "We offer world-class sports arenas, football/cricket grounds, basketball courts, indoor gaming, music & dance studios, and state-of-the-art STEAM laboratories."
  },
  {
    category: "Student Life",
    q: "What pastoral care and student support systems are in place?",
    a: "We provide comprehensive pastoral care, guidance counselors, regular wellness checks, and a nurturing environment focused on emotional and physical wellbeing."
  }
];

export function FaqPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openIndex, setOpenIndex] = useState(0);
  const [sidebarState, setSidebarState] = useState('normal');
  const gridRef = React.useRef(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!gridRef.current) return;
      if (window.innerWidth <= 1024) {
        setSidebarState('normal');
        return;
      }

      const gridRect = gridRef.current.getBoundingClientRect();
      const gridTop = gridRect.top + window.scrollY;
      const gridHeight = gridRef.current.offsetHeight;
      const sidebarHeight = 580;
      const scrollY = window.scrollY;

      const triggerTop = gridTop - 115;
      const triggerBottom = gridTop + gridHeight - sidebarHeight - 115;

      if (scrollY < triggerTop) {
        setSidebarState('normal');
      } else if (scrollY >= triggerTop && scrollY < triggerBottom) {
        setSidebarState('fixed');
      } else {
        setSidebarState('bottom');
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const filteredFaqs = activeCategory === "All Questions"
    ? faqs
    : faqs.filter(f => f.category === activeCategory);

  return (
    <div className="faq-page">
      <div className="faq-container">

        {/* Breadcrumb */}
        <div className="faq-breadcrumb">
          <button onClick={() => onNavigate('home')}>Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('admission-info')}>Admissions</button>
          <span>/</span>
          <strong>Frequently Asked Questions</strong>
        </div>

        {/* Hero Section */}
        <div className="faq-hero">
          <div className="faq-hero-copy">
            <div className="faq-kicker">
              <span />
              ADMISSIONS 2027–28
            </div>
            <h1>Frequently Asked Questions</h1>
            <p>
              Find quick answers to common questions about admissions, academics, fees, facilities and student life at Grandeur School.
            </p>
          </div>
          <div className="faq-hero-image-wrap">
            <img src={campusImg} alt="Grandeur School Campus" />
          </div>
        </div>

        {/* Category Navigation Bar */}
        <div className="faq-categories-bar">
          {categories.map((cat, idx) => (
            <React.Fragment key={cat}>
              <button
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(0);
                }}
                className={`faq-cat-tab ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
              {idx < categories.length - 1 && <div className="faq-cat-divider" />}
            </React.Fragment>
          ))}
        </div>

        {/* Main Layout (70% / 30%) */}
        <div className="faq-main-grid" ref={gridRef}>

          {/* Left Accordion Column */}
          <div className="faq-left-column">
            <div className="faq-section-title-wrap">
              <h2>Popular Questions</h2>
              <p>Answers to the most common questions from parents and students.</p>
            </div>

            <div className="faq-accordion-list">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={idx} className={`faq-accordion-item ${isOpen ? 'open' : ''}`}>
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="faq-question-btn"
                    >
                      <span>{faq.q}</span>
                      <span className="faq-toggle-icon">{isOpen ? '–' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer-box">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Column */}
          <div className={`faq-right-column ${sidebarState === 'fixed' ? 'is-fixed' : sidebarState === 'bottom' ? 'is-bottom' : ''}`}>

            {/* Burgundy Contact Card */}
            <div className="faq-burgundy-card">
              <div className="faq-card-icon-wrap">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3>Still Have a Question?</h3>
              <p>Our admissions team is here to help you with any queries.</p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('campus-tour');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="faq-ask-btn"
              >
                <span>Ask a Question</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Contact Details Card */}
            <div className="faq-contact-details-card">
              <div className="faq-contact-row">
                <div className="faq-contact-icon">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+917983887676" className="faq-contact-info-text">
                  +91 79838 87676
                </a>
              </div>

              <div className="faq-contact-row">
                <div className="faq-contact-icon">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:admissions@grandeurschool.in" className="faq-contact-info-text">
                  admissions@grandeurschool.in
                </a>
              </div>

              <div className="faq-contact-row">
                <div className="faq-contact-icon">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="faq-contact-info-text">
                  Grandeur School, Rajpur Road, Dehradun, Uttarakhand – 248001
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
