import React from 'react';
import { BookOpen, Users, Award, Shield, FileText, Calendar, Info, CheckCircle2 } from 'lucide-react';
import studentsImg from '../assets/students.webp';
import '../styles/FeeStructurePage.css';

const feeData = [
  { class: 'Nursery', admission: '₹10,000', tuition: '₹16,000', dev: '₹6,000', activity: '₹4,000', total: '₹84,000' },
  { class: 'LKG', admission: '₹10,000', tuition: '₹16,000', dev: '₹6,000', activity: '₹4,000', total: '₹84,000' },
  { class: 'UKG', admission: '₹10,000', tuition: '₹17,000', dev: '₹6,000', activity: '₹4,000', total: '₹88,000' },
  { class: 'Class I – II', admission: '₹12,000', tuition: '₹18,000', dev: '₹7,000', activity: '₹4,500', total: '₹97,000' },
  { class: 'Class III – V', admission: '₹12,000', tuition: '₹19,000', dev: '₹7,000', activity: '₹5,000', total: '₹1,02,000' },
  { class: 'Class VI – VIII', admission: '₹15,000', tuition: '₹21,000', dev: '₹8,000', activity: '₹5,000', total: '₹1,19,000' },
  { class: 'Class IX – X', admission: '₹15,000', tuition: '₹23,000', dev: '₹8,000', activity: '₹5,500', total: '₹1,28,000' },
  { class: 'Class XI – XII', admission: '₹18,000', tuition: '₹26,000', dev: '₹9,000', activity: '₹6,000', total: '₹1,49,000', subtitle: 'Science / Commerce / Humanities' },
];

export function FeeStructurePage({ onNavigate }) {
  return (
    <div className="fee-page">
      <div className="fee-container">
        {/* Breadcrumb */}
        <div className="fee-breadcrumb">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</button>
          <b>/</b>
          <span>Admissions</span>
          <b>/</b>
          <strong>Fee Structure</strong>
        </div>

        {/* Hero Section */}
        <div className="fee-hero">
          <div className="fee-hero-copy">
            <div className="fee-kicker">
              <span></span>
              ADMISSIONS
            </div>
            <h1>Fee Structure</h1>
            <h2>Academic Session 2027 – 28</h2>
            <p>
              A transparent and comprehensive fee structure designed to support quality education and the holistic development of every learner at Grandeur School.
            </p>
          </div>
          <div className="fee-hero-image">
            <img src={studentsImg} alt="Grandeur School Students" />
          </div>
        </div>

        {/* Fee Highlights Strip */}
        <div className="fee-highlights-strip">
          <div className="fee-highlight-card">
            <BookOpen className="fee-highlight-icon" />
            <h4>Transparent Fee Policy</h4>
            <p>Clear, upfront fee details with no hidden charges.</p>
          </div>
          <div className="fee-highlight-card">
            <Award className="fee-highlight-icon" />
            <h4>Quality Education</h4>
            <p>Exceptional academic standards and world-class faculty.</p>
          </div>
          <div className="fee-highlight-card">
            <Users className="fee-highlight-icon" />
            <h4>Holistic Development</h4>
            <p>Balanced focus on sports, arts, and character building.</p>
          </div>
          <div className="fee-highlight-card">
            <Shield className="fee-highlight-icon" />
            <h4>Safe & Supportive Campus</h4>
            <p>A secure, inspiring environment for every child.</p>
          </div>
        </div>

        {/* Annual Fee Structure Table / Cards Section */}
        <div className="fee-section">
          <div className="fee-section-header">
            <div>
              <h2>Annual Fee Structure</h2>
            </div>
          </div>

          {/* Desktop/Tablet Wide Table */}
          <div className="fee-desktop-view">
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Admission Fee<br /><span style={{ fontSize: '11px', opacity: 0.85 }}>(One Time)</span></th>
                  <th>Tuition Fee<br /><span style={{ fontSize: '11px', opacity: 0.85 }}>(Per Quarter)</span></th>
                  <th>Development Fee<br /><span style={{ fontSize: '11px', opacity: 0.85 }}>(Annual)</span></th>
                  <th>Activity Fee<br /><span style={{ fontSize: '11px', opacity: 0.85 }}>(Annual)</span></th>
                  <th>Total Annual Fee<br /><span style={{ fontSize: '11px', opacity: 0.85 }}>(Approx.)</span></th>
                </tr>
              </thead>
              <tbody>
                {feeData.map((row, idx) => (
                  <tr key={idx}>
                    <td>
                      {row.class}
                      {row.subtitle && <span className="stream-subtext">({row.subtitle})</span>}
                    </td>
                    <td>{row.admission}</td>
                    <td>{row.tuition}</td>
                    <td>{row.dev}</td>
                    <td>{row.activity}</td>
                    <td style={{ fontWeight: '800', color: '#07552F' }}>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (No Horizontal Scroll Needed) */}
          <div className="fee-mobile-cards">
            {feeData.map((row, idx) => (
              <div className="fee-mobile-card" key={idx}>
                <div className="fee-mobile-card-header">
                  <h3>{row.class}</h3>
                  {row.subtitle && <span className="fee-mobile-stream">{row.subtitle}</span>}
                </div>
                <div className="fee-mobile-card-body">
                  <div className="fee-mobile-row">
                    <span>Admission Fee (One Time):</span>
                    <strong>{row.admission}</strong>
                  </div>
                  <div className="fee-mobile-row">
                    <span>Tuition Fee (Per Qtr):</span>
                    <strong>{row.tuition}</strong>
                  </div>
                  <div className="fee-mobile-row">
                    <span>Development Fee (Annual):</span>
                    <strong>{row.dev}</strong>
                  </div>
                  <div className="fee-mobile-row">
                    <span>Activity Fee (Annual):</span>
                    <strong>{row.activity}</strong>
                  </div>
                </div>
                <div className="fee-mobile-card-footer">
                  <span>Total Annual Fee (Approx.):</span>
                  <strong className="fee-mobile-total">{row.total}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Charges, Payment Schedule, Important Information Grid */}
        <div className="fee-grid-3">
          {/* Additional Charges */}
          <div className="fee-panel">
            <h3 className="fee-panel-title">
              <FileText />
              Additional Charges
            </h3>
            <table className="fee-mini-table">
              <tbody>
                <tr>
                  <td>Transportation Fee</td>
                  <td>₹2,000 – ₹4,000<br /><span style={{ fontSize: '11px', color: '#7a6c62' }}>per month, as per route</span></td>
                </tr>
                <tr>
                  <td>Meal Plan (Optional)</td>
                  <td>₹1,500<br /><span style={{ fontSize: '11px', color: '#7a6c62' }}>per month</span></td>
                </tr>
                <tr>
                  <td>Uniform (Set)</td>
                  <td>As per school norms</td>
                </tr>
                <tr>
                  <td>Books & Stationery</td>
                  <td>As per class requirement</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Fee Payment Schedule */}
          <div className="fee-panel">
            <h3 className="fee-panel-title">
              <Calendar />
              Fee Payment Schedule
            </h3>
            <div className="fee-schedule-list">
              <div className="fee-schedule-item">
                <div className="fee-schedule-bullet"></div>
                <div className="fee-schedule-content">
                  <h4>Tuition Fee (Quarterly)</h4>
                  <p>Paid in 4 quarters (Apr–Jun, Jul–Sep, Oct–Dec, Jan–Mar) by the 10th of the starting month.</p>
                </div>
              </div>
              <div className="fee-schedule-item">
                <div className="fee-schedule-bullet"></div>
                <div className="fee-schedule-content">
                  <h4>Development Fee</h4>
                  <p>Payable annually at the beginning of the academic session.</p>
                </div>
              </div>
              <div className="fee-schedule-item">
                <div className="fee-schedule-bullet"></div>
                <div className="fee-schedule-content">
                  <h4>Activity & Admission Fee</h4>
                  <p>Admission fee is one-time; activity fee is payable annually as per school policy.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Important Information */}
          <div className="fee-panel">
            <h3 className="fee-panel-title">
              <Info />
              Important Information
            </h3>
            <ul className="fee-info-list">
              <li>
                <span className="fee-info-dot"></span>
                <span>The above fee structure is applicable for the academic session 2027–28.</span>
              </li>
              <li>
                <span className="fee-info-dot"></span>
                <span>Fees are subject to change as per the school's policy.</span>
              </li>
              <li>
                <span className="fee-info-dot"></span>
                <span>Security deposit is refundable at the time of withdrawal, as per school rules.</span>
              </li>
              <li>
                <span className="fee-info-dot"></span>
                <span>All payments can be made online or at the school office.</span>
              </li>
              <li>
                <span className="fee-info-dot"></span>
                <span>For any queries, please contact the Admissions Office.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Final Notice */}
        <div className="fee-bottom-notice">
          <div className="fee-notice-badge">Note</div>
          <p>
            The fee structure is indicative and may vary. Please contact the school for the most up-to-date information.
          </p>
        </div>
      </div>
    </div>
  );
}
