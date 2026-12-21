import React, { useState } from 'react';
import '../styles/SecondaryPage.css';

const photos = {
  hero: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85',
  overview: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=85',
  science: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=85',
  commerce: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=85',
  humanities: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=85',
  counseling: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=700&q=85',
  sports: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&q=85'
};

const activities = [
  { title: 'Advanced Labs', icon: '🔬', image: photos.science },
  { title: 'Commerce & Finance', icon: '📊', image: photos.commerce },
  { title: 'Humanities & Debates', icon: '🏛️', image: photos.humanities },
  { title: 'Career Counseling', icon: '🎓', image: photos.counseling },
  { title: 'Sports & Leadership', icon: '🏆', image: photos.sports }
];

const faculty = [
  { name: 'Dr. R. K. Sharma', role: 'Dean of Senior Secondary', initials: 'RS', color: 'sage' },
  { name: 'Prof. Meenakshi Iyer', role: 'Head of Sciences', initials: 'MI', color: 'rose' },
  { name: 'Mr. Anand Vardhan', role: 'Commerce Faculty', initials: 'AV', color: 'gold' },
  { name: 'Dr. Shalini Gupta', role: 'Humanities Lead', initials: 'SG', color: 'blue' }
];

const faqs = [
  ['What streams are offered in Senior Secondary (Classes XI–XII)?', 'We offer Science (PCM & PCB with Computer Science/Biotechnology), Commerce (with Mathematics/Applied Maths & Economics), and Humanities (Political Science, History, Psychology, Economics).'],
  ['How does the school support students preparing for competitive exams (JEE/NEET/CUET)?', 'We provide integrated coaching modules, rigorous practice tests, conceptual problem-solving sessions, and expert faculty mentorship alongside regular CBSE coursework.'],
  ['What career counseling and university placement guidance is provided?', 'Our dedicated Career Cell offers psychometric assessments, university application workshops, essay writing support, profile building, and one-on-one counseling.'],
  ['What are the school hours for Secondary & Senior Secondary?', 'Classes operate from 8:00 AM to 2:45 PM, incorporating advanced lab hours, remedial sessions, and sports/extracurricular activities.']
];

function Icon({ children }) { return <span className="sec-icon" aria-hidden="true">{children}</span>; }

export default function SecondaryPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(-1);
  return (
    <main className="sec-page pt-28">
      <div className="sec-container">
        <nav className="sec-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#075532] cursor-pointer">Home</button>
          <b>›</b>
          <button onClick={() => onNavigate('academics')} className="hover:text-[#075532] cursor-pointer">Academics</button>
          <b>›</b>
          <strong>Secondary & Senior Secondary</strong>
        </nav>

        <section className="sec-hero">
          <div className="sec-hero-copy">
            <div className="sec-kicker"><i /> CLASSES IX – XII <i /></div>
            <h1>Secondary & Senior Secondary</h1>
            <h2>Preparing for Board Excellence, University & Beyond</h2>
            <p>Senior secondary education at Grandeaur provides rigorous academic streams (Science, Commerce, Humanities), advanced laboratories, competitive exam coaching, and holistic career counseling to prepare students for top universities worldwide.</p>
            <div className="sec-actions">
              <a className="sec-btn sec-btn-primary" href="#admissions" onClick={() => onNavigate('home')}>Enquire About Admission <span>→</span></a>
              <a className="sec-btn sec-btn-outline" href="#faculty">Book a Visit</a>
            </div>
          </div>
          <div className="sec-hero-image"><img src={photos.hero} alt="Senior secondary students collaborating in modern campus" /></div>
        </section>

        <section className="sec-facts" aria-label="Secondary facts">
          <div className="sec-fact"><Icon>🎓</Icon><div><small>Classes</small><strong>Classes IX – XII</strong></div></div>
          <div className="sec-fact"><Icon>🌐</Icon><div><small>Board</small><strong>CBSE</strong></div></div>
          <div className="sec-fact"><Icon>👥</Icon><div><small>Student–Teacher Ratio</small><strong>1 : 18</strong></div></div>
          <div className="sec-fact"><Icon>📅</Icon><div><small>Age Group</small><strong>14 – 18 Years</strong></div></div>
        </section>

        <section className="sec-overview">
          <div className="sec-overview-image"><img src={photos.overview} alt="Senior secondary students in university-style discussion" /></div>
          <div className="sec-overview-copy">
            <h2 className="sec-section-title">Overview</h2>
            <p>Our Senior Secondary program equips students with mastery in their chosen disciplines, critical analytical ability, leadership, research aptitude, and comprehensive university admission guidance.</p>
            <div className="sec-values">
              <div><span>⭐</span><strong>Academic<br/>Excellence</strong></div>
              <div><span>🚀</span><strong>Career<br/>Readiness</strong></div>
              <div><span>🔬</span><strong>Research<br/>Aptitude</strong></div>
              <div><span>🌍</span><strong>Global<br/>Perspective</strong></div>
            </div>
          </div>
        </section>

        <section className="sec-two-panels">
          <article className="sec-panel sec-curriculum">
            <h2 className="sec-section-title">Streams & Curriculum</h2>
            <p>Comprehensive CBSE streams offering deep specialization in Science, Commerce, and Humanities, combined with rigorous skill-based electives and entrance preparation.</p>
            <div className="sec-subjects">
              <span>⚗️ Science (PCM/PCB)</span>
              <span>📊 Commerce (Maths/Acc)</span>
              <span>🏛️ Humanities</span>
              <span>📐 Applied Mathematics</span>
              <span>💻 Computer Science</span>
              <span>🎯 Career & Skill Prep</span>
            </div>
          </article>
          <article className="sec-panel sec-teaching">
            <div className="sec-teaching-text">
              <h2 className="sec-section-title">How We Teach</h2>
              <p>Rigorous academic instruction, advanced experimental laboratory work, mock board examinations, and personalized university counseling sessions.</p>
              <ul>
                <li>Mastery-based conceptual and board exam coaching</li>
                <li>Integrated JEE, NEET, and CUET preparatory modules</li>
                <li>Dedicated university guidance and profile building</li>
                <li>Leadership seminars and research symposiums</li>
              </ul>
            </div>
            <div className="sec-toy" aria-hidden="true">
              <div className="sec-grad-cap">🎓</div>
            </div>
          </article>
        </section>

        <section className="sec-activities">
          <div className="sec-section-heading">
            <div>
              <h2 className="sec-section-title">Learning Beyond the Classroom</h2>
              <p>Programs designed to build professional competence, intellectual maturity, and holistic leadership.</p>
            </div>
            <a href="#activities">View All Activities <span>→</span></a>
          </div>
          <div className="sec-activity-grid">
            {activities.map((item) => (
              <article className="sec-activity-card" key={item.title}>
                <img src={item.image} alt={item.title}/>
                <div><span>{item.icon}</span><strong>{item.title}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec-faculty" id="faculty">
          <h2 className="sec-section-title">Faculty for this Stage</h2>
          <div className="sec-faculty-grid">
            {faculty.map((person, i) => (
              <article className="sec-faculty-card" key={i}>
                <div className={`sec-avatar ${person.color}`}>{person.initials}</div>
                <div><strong>{person.name}</strong><small>{person.role}</small></div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec-faq">
          <div className="sec-faq-title">
            <h2>Questions<br/>Parents Ask</h2>
            <span>❓</span>
          </div>
          <div className="sec-faq-list">
            {faqs.map(([question, answer], i) => (
              <article className={`sec-faq-item ${openFaq === i ? 'is-open' : ''}`} key={question}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  <span>{question}</span>
                  <b>{openFaq === i ? '−' : '+'}</b>
                </button>
                {openFaq === i && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
