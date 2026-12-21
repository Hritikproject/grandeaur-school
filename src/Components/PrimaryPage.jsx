import React, { useState } from 'react';
import '../styles/PrimaryPage.css';

const photos = {
  hero: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1400&q=85',
  overview: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=85',
  science: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=85',
  sports: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=700&q=85',
  arts: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=85',
  robotics: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=700&q=85',
  library: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85'
};

const activities = [
  { title: 'Science Labs', icon: '⚗️', image: photos.science },
  { title: 'Sports & Games', icon: '⚽', image: photos.sports },
  { title: 'Creative Arts', icon: '🎨', image: photos.arts },
  { title: 'Robotics & Coding', icon: '💻', image: photos.robotics },
  { title: 'Library & Reading', icon: '📚', image: photos.library }
];

const faculty = [
  { name: 'Mrs. Sunita Sharma', role: 'Head of Primary', initials: 'SS', color: 'sage' },
  { name: 'Mr. Rajesh Verma', role: 'Mathematics Educator', initials: 'RV', color: 'rose' },
  { name: 'Dr. Anita Sen', role: 'Science Lead', initials: 'AS', color: 'gold' },
  { name: 'Ms. Priya Nair', role: 'English Lead', initials: 'PN', color: 'blue' }
];

const faqs = [
  ['What is the assessment pattern for Primary classes?', 'Primary assessment follows continuous and comprehensive evaluation with formative assignments, projects, peer learning, and term assessments designed to reduce stress.'],
  ['How does the school encourage experiential learning in Primary?', 'We integrate hands-on science experiments, mathematics toolkits, interactive smart boards, and project-based collaborative tasks into daily lessons.'],
  ['What co-curricular opportunities are available for Classes III–V?', 'Students participate in inter-house sports, debate, classical and western dance, instrumental music, robotics, coding, and environmental clubs.'],
  ['What are the school hours for Primary section?', 'Primary classes operate from 8:00 AM to 2:15 PM, including lunch and designated sports/activity intervals.']
];

function Icon({ children }) { return <span className="pri-icon" aria-hidden="true">{children}</span>; }

export default function PrimaryPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(-1);
  return (
    <main className="pri-page pt-28">
      <div className="pri-container">
        <nav className="pri-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#075532] cursor-pointer">Home</button>
          <b>›</b>
          <button onClick={() => onNavigate('academics')} className="hover:text-[#075532] cursor-pointer">Academics</button>
          <b>›</b>
          <strong>Primary</strong>
        </nav>

        <section className="pri-hero">
          <div className="pri-hero-copy">
            <div className="pri-kicker"><i /> CLASSES III – V <i /></div>
            <h1>Primary</h1>
            <h2>Building Strong Foundations in Reading, Number and Thinking</h2>
            <p>Primary years deepen the foundations of learning with a focus on reading fluency, mathematical reasoning, scientific curiosity, and key life skills such as empathy, collaboration, and structured problem-solving.</p>
            <div className="pri-actions">
              <a className="pri-btn pri-btn-primary" href="#admissions" onClick={() => onNavigate('home')}>Enquire About Admission <span>→</span></a>
              <a className="pri-btn pri-btn-outline" href="#faculty">Book a Visit</a>
            </div>
          </div>
          <div className="pri-hero-image"><img src={photos.hero} alt="Primary school students studying actively in classroom" /></div>
        </section>

        <section className="pri-facts" aria-label="Primary facts">
          <div className="pri-fact"><Icon>📖</Icon><div><small>Classes</small><strong>Classes III – V</strong></div></div>
          <div className="pri-fact"><Icon>🌐</Icon><div><small>Board</small><strong>CBSE</strong></div></div>
          <div className="pri-fact"><Icon>👥</Icon><div><small>Student–Teacher Ratio</small><strong>1 : 20</strong></div></div>
          <div className="pri-fact"><Icon>📅</Icon><div><small>Age Group</small><strong>8 – 11 Years</strong></div></div>
        </section>

        <section className="pri-overview">
          <div className="pri-overview-image"><img src={photos.overview} alt="Primary students collaborating in interactive classroom" /></div>
          <div className="pri-overview-copy">
            <h2 className="pri-section-title">Overview</h2>
            <p>Our Primary curriculum bridges foundational early education with middle school academic depth. We nurture inquisitive minds through structured inquiry, collaborative group projects, digital literacy, and holistic moral values.</p>
            <div className="pri-values">
              <div><span>🎯</span><strong>Academic<br/>Rigor</strong></div>
              <div><span>🤝</span><strong>Collaborative<br/>Learning</strong></div>
              <div><span>💡</span><strong>Critical<br/>Thinking</strong></div>
              <div><span>🌱</span><strong>Character<br/>Building</strong></div>
            </div>
          </div>
        </section>

        <section className="pri-two-panels">
          <article className="pri-panel pri-curriculum">
            <h2 className="pri-section-title">Curriculum</h2>
            <p>An expansive CBSE-aligned curriculum emphasizing English literature, advanced numeracy, general science, social studies, second and third languages, and digital technology.</p>
            <div className="pri-subjects">
              <span>📖 English & Lit</span>
              <span>📐 Mathematics</span>
              <span>✍️ Hindi / Sanskrit</span>
              <span>🔬 General Science</span>
              <span>🌍 Social Science</span>
              <span>💻 Computer Science</span>
            </div>
          </article>
          <article className="pri-panel pri-teaching">
            <div className="pri-teaching-text">
              <h2 className="pri-section-title">How We Teach</h2>
              <p>Lessons combine conceptual instruction with inquiry-based experiments, multimedia presentations, peer discussions, and continuous formative mentoring.</p>
              <ul>
                <li>Concept-first experiential learning modules</li>
                <li>Digital smart-boards and interactive labs</li>
                <li>Regular formative assessments & constructive feedback</li>
                <li>Emphasis on public speaking and creative writing</li>
              </ul>
            </div>
            <div className="pri-toy" aria-hidden="true">
              <div className="pri-globe-icon">🌐</div>
            </div>
          </article>
        </section>

        <section className="pri-activities">
          <div className="pri-section-heading">
            <div>
              <h2 className="pri-section-title">Learning Beyond the Classroom</h2>
              <p>Comprehensive co-curricular activities designed to build leadership, physical fitness, aesthetic appreciation, and technological aptitude.</p>
            </div>
            <a href="#activities">View All Activities <span>→</span></a>
          </div>
          <div className="pri-activity-grid">
            {activities.map((item) => (
              <article className="pri-activity-card" key={item.title}>
                <img src={item.image} alt={item.title}/>
                <div><span>{item.icon}</span><strong>{item.title}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="pri-faculty" id="faculty">
          <h2 className="pri-section-title">Faculty for this Stage</h2>
          <div className="pri-faculty-grid">
            {faculty.map((person, i) => (
              <article className="pri-faculty-card" key={i}>
                <div className={`pri-avatar ${person.color}`}>{person.initials}</div>
                <div><strong>{person.name}</strong><small>{person.role}</small></div>
              </article>
            ))}
          </div>
        </section>

        <section className="pri-faq">
          <div className="pri-faq-title">
            <h2>Questions<br/>Parents Ask</h2>
            <span>❓</span>
          </div>
          <div className="pri-faq-list">
            {faqs.map(([question, answer], i) => (
              <article className={`pri-faq-item ${openFaq === i ? 'is-open' : ''}`} key={question}>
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
