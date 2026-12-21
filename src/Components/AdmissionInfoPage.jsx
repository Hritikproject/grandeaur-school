import React, { useState } from 'react';
import { BookOpen, Users, Award, Shield, Check, FileText, Info, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import studentsImg from '../assets/students.webp';
import '../styles/AdmissionInfoPage.css';

const faqData = [
  {
    q: "What is the admission process at Grandeur School?",
    a: "The admission process involves submitting an enquiry, completing the admission form, attending an interaction session where applicable and completing the admission formalities upon confirmation."
  },
  {
    q: "What is the age criteria for admission?",
    a: "Age eligibility depends on the class applied for and the applicable school admission guidelines. Parents should contact the admissions office for confirmation."
  },
  {
    q: "Which curriculum does the school follow?",
    a: "Grandeur School follows the CBSE curriculum, offering a robust, holistic and balanced educational foundation."
  },
  {
    q: "What documents are required at the time of admission?",
    a: "Parents may need to submit the completed admission form, birth certificate, previous school report card where applicable, transfer certificate where applicable, identity details and passport-size photographs."
  },
  {
    q: "Is there an interaction or assessment for admission?",
    a: "An interaction or assessment may be conducted depending on the class level and the school's admission policy to understand the child's readiness."
  },
  {
    q: "When does the admission process start?",
    a: "Admission schedules and seat availability are announced by the school. Parents can contact the admissions office for the latest academic session details."
  }
];

export function AdmissionInfoPage({ onNavigate }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="admin-info-page">
      <div className="admin-container">
        {/* Breadcrumb */}
        <div className="admin-breadcrumb">
          <button onClick={() => onNavigate('home')}>Home</button>
          <b>/</b>
          <span>Admissions</span>
          <b>/</b>
          <strong>Admission Information</strong>
        </div>

        {/* Hero Section */}
        <div className="admin-hero">
          <div className="admin-hero-copy">
            <div className="admin-kicker">
              <span></span>
              ADMISSIONS
            </div>
            <h1>Admission Information</h1>
            <h2>Join the Grandeur School Family</h2>
            <p>
              A simple, transparent and student-focused admission process designed to make your child's educational journey smooth, enriching and hassle-free.
            </p>
          </div>
          <div className="admin-hero-image">
            <img src={studentsImg} alt="Grandeur School Students" />
          </div>
        </div>

        {/* School Highlights Strip */}
        <div className="admin-highlights-strip">
          <div className="admin-highlight-card">
            <BookOpen className="admin-highlight-icon" />
            <h4>CBSE Curriculum</h4>
            <p>A strong academic foundation for holistic growth.</p>
          </div>
          <div className="admin-highlight-card">
            <Users className="admin-highlight-icon" />
            <h4>Inclusive Environment</h4>
            <p>A safe, supportive and diverse learning space.</p>
          </div>
          <div className="admin-highlight-card">
            <Award className="admin-highlight-icon" />
            <h4>All-Round Development</h4>
            <p>Academics, sports, arts and life skills.</p>
          </div>
          <div className="admin-highlight-card">
            <Shield className="admin-highlight-icon" />
            <h4>Safe & Secure Campus</h4>
            <p>A secure and child-friendly environment.</p>
          </div>
        </div>

        {/* Admission Process (Ref 93 Style) */}
        <div className="admin-section">
          <div className="admin-section-header">
            <div>
              <h2>Admission Process</h2>
              <div className="admin-underline"></div>
            </div>
            <p className="admin-section-subtitle">A simple and transparent process from enquiry to enrolment.</p>
          </div>

          <div className="admin-process-row">
            <div className="admin-process-step-card">
              <span className="admin-step-badge">01</span>
              <div className="admin-step-icon-wrap">
                <FileText />
              </div>
              <h3>Enquiry</h3>
              <p>Submit an enquiry through the website or school office.</p>
            </div>

            <div className="admin-step-arrow">→</div>

            <div className="admin-process-step-card">
              <span className="admin-step-badge">02</span>
              <div className="admin-step-icon-wrap">
                <ClipboardCheck />
              </div>
              <h3>Application</h3>
              <p>Fill in the admission form with the required details.</p>
            </div>

            <div className="admin-step-arrow">→</div>

            <div className="admin-process-step-card">
              <span className="admin-step-badge">03</span>
              <div className="admin-step-icon-wrap">
                <Users />
              </div>
              <h3>Interaction</h3>
              <p>Attend a short interaction session as applicable to the class level.</p>
            </div>

            <div className="admin-step-arrow">→</div>

            <div className="admin-process-step-card">
              <span className="admin-step-badge">04</span>
              <div className="admin-step-icon-wrap">
                <CheckCircle2 />
              </div>
              <h3>Confirmation</h3>
              <p>Receive admission confirmation and complete the required formalities.</p>
            </div>
          </div>
        </div>

        {/* Required Documents + Age Criteria */}
        <div className="admin-section">
          <div className="admin-grid-2">
            {/* Required Documents */}
            <div className="admin-card-box">
              <h3>Required Documents</h3>
              <div className="admin-docs-list">
                {[
                  "Duly filled Admission Form",
                  "Birth Certificate (copy)",
                  "Previous School Report Card (last 2 years, if applicable)",
                  "Transfer Certificate (if applicable)",
                  "Aadhaar Card (child & parents)",
                  "Passport Size Photographs (2 of the child)"
                ].map((doc, idx) => (
                  <div key={idx} className="admin-doc-item">
                    <FileText />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Age Criteria */}
            <div className="admin-card-box">
              <h3>Age Criteria</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Age (as on 31st March)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nursery</strong></td>
                    <td>3+ years</td>
                  </tr>
                  <tr>
                    <td><strong>LKG</strong></td>
                    <td>4+ years</td>
                  </tr>
                  <tr>
                    <td><strong>UKG</strong></td>
                    <td>5+ years</td>
                  </tr>
                  <tr>
                    <td><strong>Class I</strong></td>
                    <td>6+ years</td>
                  </tr>
                </tbody>
              </table>
              <div className="admin-table-note">
                <Info />
                <span>For other classes, age and eligibility will be considered as per applicable CBSE guidelines and school admission policy.</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ & Important Information Grid */}
        <div className="admin-section" style={{ marginBottom: 0 }}>
          <div className="admin-section-header">
            <div>
              <h2>Frequently Asked Questions (FAQs)</h2>
              <div className="admin-underline"></div>
            </div>
          </div>

          <div className="admin-faq-info-grid">
            {/* FAQ Accordion */}
            <div className="admin-faq-accordion">
              {faqData.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="admin-faq-item">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="admin-faq-question"
                    >
                      <span>{faq.q}</span>
                      <span className="admin-faq-icon">{isOpen ? '–' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="admin-faq-answer">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Important Information Panel */}
            <div className="admin-info-panel">
              <h3>Important Information</h3>
              <div className="admin-info-list">
                <div className="admin-info-point">
                  <Check />
                  <span>Admissions are open for Nursery to Class XII, subject to availability.</span>
                </div>
                <div className="admin-info-point">
                  <Check />
                  <span>Seats are limited and subject to timely completion of formalities.</span>
                </div>
                <div className="admin-info-point">
                  <Check />
                  <span>The school strictly follows the CBSE curriculum framework.</span>
                </div>
                <div className="admin-info-point">
                  <Check />
                  <span>Admission is based on eligibility, interaction where applicable and document verification.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
