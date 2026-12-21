import React from 'react';
import '../styles/CurriculumPage.css';

const curriculumAtAGlance = [
  {
    stage: 'Early Years',
    classes: 'Nursery – Class II',
    subjects: 'English, Mathematics, Hindi, Physical Education, Social Science, Art & Craft, General Knowledge, Computer Science, Moral Science'
  },
  {
    stage: 'Primary',
    classes: 'Classes III – V',
    subjects: 'English, Mathematics, Hindi, Physical Education, Social Science, Art & Craft, General Knowledge, Computer Science, Moral Science'
  },
  {
    stage: 'Middle School',
    classes: 'Classes VI – VIII',
    subjects: 'English, Mathematics, Hindi, Physics, Chemistry, Biology, History/Civics, Geography, Sanskrit, Art & Craft, General Knowledge, Computer Science, Moral Science, Physical Education'
  },
  {
    stage: 'Secondary & Senior Secondary',
    classes: 'Classes IX – XII',
    subjects: 'English, Mathematics, Physics, Chemistry, Biology, History/Civics, Geography, Sanskrit, Computer Application, Physical Education, Economics, Accountancy, Commerce, General Studies, Health Education'
  }
];

const subjectOverview = [
  {
    subject: 'English',
    focus: 'Language proficiency, reading, writing, communication and literary appreciation.'
  },
  {
    subject: 'Mathematics',
    focus: 'Conceptual understanding, problem-solving, logical and analytical thinking.'
  },
  {
    subject: 'Hindi',
    focus: 'Language skills, literature, expression and cultural understanding.'
  },
  {
    subject: 'Science (Physics, Chemistry, Biology)',
    focus: 'Scientific inquiry, experimentation, application and environmental awareness.'
  },
  {
    subject: 'Social Science (History/Civics, Geography)',
    focus: 'Understanding society, governance, heritage, environment and global perspectives.'
  },
  {
    subject: 'Computer Science / Computer Application',
    focus: 'Digital literacy, computational thinking and responsible use of technology.'
  },
  {
    subject: 'Physical Education',
    focus: 'Fitness, sports, teamwork and a healthy lifestyle.'
  },
  {
    subject: 'Art & Craft',
    focus: 'Creativity, self-expression and aesthetic appreciation.'
  },
  {
    subject: 'Moral Science / General Knowledge',
    focus: 'Values, life skills, ethical behaviour and awareness about the world.'
  }
];

export default function CurriculumPage({ onNavigate }) {
  return (
    <main className="cp-page pt-28">
      <div className="cp-container">
        {/* Breadcrumb */}
        <nav className="cp-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#064D2D] cursor-pointer">Home</button>
          <b>›</b>
          <button onClick={() => onNavigate('academics')} className="hover:text-[#064D2D] cursor-pointer">Academics</button>
          <b>›</b>
          <strong>Curriculum</strong>
        </nav>

        {/* Intro Section */}
        <header className="cp-header">
          <div className="cp-kicker">
            <span />
            ACADEMIC EXCELLENCE
          </div>
          <h1>Our Curriculum</h1>
          <h2>A Well-Structured, Holistic & Future-Ready Curriculum</h2>
          <p>
            A balanced curriculum aligned with CBSE standards that builds strong academic foundations, nurtures curiosity and develops essential life skills for a dynamic world.
          </p>
        </header>

        {/* Section 1: Curriculum at a Glance */}
        <section className="cp-section">
          <div className="cp-section-title-wrap">
            <h2>Curriculum at a Glance</h2>
            <div className="cp-underline" />
          </div>

          <div className="cp-table-wrapper">
            <table className="cp-table">
              <thead>
                <tr>
                  <th style={{ width: '22%' }}>Academic Stage</th>
                  <th style={{ width: '22%', textAlign: 'center' }}>Classes</th>
                  <th style={{ width: '56%' }}>Subjects</th>
                </tr>
              </thead>
              <tbody>
                {curriculumAtAGlance.map((row, idx) => (
                  <tr key={idx}>
                    <td className="cp-stage-cell">{row.stage}</td>
                    <td className="cp-classes-cell" style={{ textAlign: 'center' }}>{row.classes}</td>
                    <td className="cp-subjects-cell">{row.subjects}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2: Subject-wise Curriculum Overview */}
        <section className="cp-section">
          <div className="cp-section-title-wrap">
            <h2>Subject-wise Curriculum Overview</h2>
            <div className="cp-underline" />
          </div>

          <div className="cp-table-wrapper">
            <table className="cp-table">
              <thead>
                <tr>
                  <th style={{ width: '36%' }}>Subject</th>
                  <th style={{ width: '64%' }}>Focus Areas</th>
                </tr>
              </thead>
              <tbody>
                {subjectOverview.map((row, idx) => (
                  <tr key={idx}>
                    <td className="cp-subject-cell">{row.subject}</td>
                    <td className="cp-focus-cell">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Final Note */}
        <div className="cp-note-box">
          <p>
            <strong className="cp-note-label">Note:</strong> Subject availability at Classes XI – XII depends on the stream selected (Science / Commerce).
          </p>
        </div>
      </div>
    </main>
  );
}
