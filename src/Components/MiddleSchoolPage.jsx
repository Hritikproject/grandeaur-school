import React, { useState } from 'react';
import '../styles/MiddleSchoolPage.css';

const photos = {
  hero: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85',
  overview: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85',
  stem: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=85',
  sports: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&q=85',
  debate: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=700&q=85',
  coding: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=85',
  music: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=700&q=85'
};

const activities = [
  { title: 'STEM & Robotics', icon: '⚡', image: photos.stem },
  { title: 'Sports & Athletics', icon: '🏅', image: photos.sports },
  { title: 'Debate & MUN', icon: '🎤', image: photos.debate },
  { title: 'Coding & AI', icon: '💻', image: photos.coding },
  { title: 'Music & Dramatics', icon: '🎵', image: photos.music }
];

const faculty = [
  { name: 'Mrs. Ritu Saxena', role: 'Head of Middle School', initials: 'RS', color: 'sage' },
  { name: 'Mr. Alok Sengupta', role: 'Physics Lead', initials: 'AS', color: 'rose' },
  { name: 'Dr. Neha Kapoor', role: 'Literature Head', initials: 'NK', color: 'gold' },
  { name: 'Mr. Vikram Malhotra', role: 'Computer Science Lead', initials: 'VM', color: 'blue' }
];

const faqs = [
  ['What additional subjects are introduced in Middle School?', 'Students are introduced to specialized Physics, Chemistry, Biology, Advanced Mathematics, Computer Science, and a third language (Sanskrit/French/German).'],
  ['How does the school prepare middle schoolers for leadership?', 'Through student council elections, house captaincies, inter-school debates, Model United Nations (MUN), and collaborative community service initiatives.'],
  ['What STEM and lab facilities are available for Classes VI–VIII?', 'Students have regular hands-on sessions in well-equipped Physics, Chemistry, Biology laboratories, and dedicated Robotics & Coding innovation hubs.'],
  ['What are the school hours for Middle School?', 'Middle School operates from 8:00 AM to 2:30 PM, incorporating academic sessions, sports, and co-curricular club activities.']
];

function Icon({ children }) { return <span className="mid-icon" aria-hidden="true">{children}</span>; }

export default function MiddleSchoolPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(-1);
  return (
    <main className="mid-page pt-28">
      <div className="mid-container">
        <nav className="mid-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#075532] cursor-pointer">Home</button>
          <b>›</b>
          <button onClick={() => onNavigate('academics')} className="hover:text-[#075532] cursor-pointer">Academics</button>
          <b>›</b>
          <strong>Middle School</strong>
        </nav>

        <section className="mid-hero">
          <div className="mid-hero-copy">
            <div className="mid-kicker"><i /> CLASSES VI – VIII <i /></div>
            <h1>Middle School</h1>
            <h2>Exploring Ideas, Building Skills and Shaping Character</h2>
            <p>Middle school is a stage of exploration and growth where students discover their interests, develop critical thinking, and build real-world skills through interactive learning, STEM labs, and collaborative projects.</p>
            <div className="mid-actions">
              <a className="mid-btn mid-btn-primary" href="#admissions" onClick={() => onNavigate('home')}>Enquire About Admission <span>→</span></a>
              <a className="mid-btn mid-btn-outline" href="#faculty">Book a Visit</a>
            </div>
          </div>
          <div className="mid-hero-image"><img src={photos.hero} alt="Middle school students in science laboratory" /></div>
        </section>

        <section className="mid-facts" aria-label="Middle School facts">
          <div className="mid-fact"><Icon>🔬</Icon><div><small>Classes</small><strong>Classes VI – VIII</strong></div></div>
          <div className="mid-fact"><Icon>🌐</Icon><div><small>Board</small><strong>CBSE</strong></div></div>
          <div className="mid-fact"><Icon>👥</Icon><div><small>Student–Teacher Ratio</small><strong>1 : 22</strong></div></div>
          <div className="mid-fact"><Icon>📅</Icon><div><small>Age Group</small><strong>11 – 14 Years</strong></div></div>
        </section>

        <section className="mid-overview">
          <div className="mid-overview-image"><img src={photos.overview} alt="Middle school students collaborating on project" /></div>
          <div className="mid-overview-copy">
            <h2 className="mid-section-title">Overview</h2>
            <p>Our Middle School program transitions students from foundational learning to advanced analytical reasoning. We foster critical inquiry, scientific experimentation, leadership, and emotional intelligence.</p>
            <div className="mid-values">
              <div><span>🧠</span><strong>Analytical<br/>Reasoning</strong></div>
              <div><span>🔬</span><strong>Scientific<br/>Inquiry</strong></div>
              <div><span>🏆</span><strong>Leadership &<br/>Teamwork</strong></div>
              <div><span>💡</span><strong>Emotional<br/>Intelligence</strong></div>
            </div>
          </div>
        </section>

        <section className="mid-two-panels">
          <article className="mid-panel mid-curriculum">
            <h2 className="mid-section-title">Curriculum</h2>
            <p>An advanced CBSE curriculum integrating specialized sciences, mathematics, computer science, social studies, literature, and multiple language pathways.</p>
            <div className="mid-subjects">
              <span>📖 English & Lit</span>
              <span>📐 Advanced Math</span>
              <span>⚡ Physics & Chem</span>
              <span>🌱 Biology</span>
              <span>🏛️ Social Studies</span>
              <span>💻 Computer Science</span>
            </div>
          </article>
          <article className="mid-panel mid-teaching">
            <div className="mid-teaching-text">
              <h2 className="mid-section-title">How We Teach</h2>
              <p>Our pedagogy emphasizes inquiry-based STEM learning, collaborative group investigations, critical debate, and personalized student mentoring.</p>
              <ul>
                <li>Experiential STEM & laboratory investigations</li>
                <li>Project-based collaborative assignments</li>
                <li>Critical thinking and public speaking forums</li>
                <li>Holistic mentorship and pastoral care</li>
              </ul>
            </div>
            <div className="mid-toy" aria-hidden="true">
              <div className="mid-atom-icon">⚛️</div>
            </div>
          </article>
        </section>

        <section className="mid-activities">
          <div className="mid-section-heading">
            <div>
              <h2 className="mid-section-title">Learning Beyond the Classroom</h2>
              <p>Engaging co-curricular programs that nurture talent, resilience, teamwork, and global awareness.</p>
            </div>
            <a href="#activities">View All Activities <span>→</span></a>
          </div>
          <div className="mid-activity-grid">
            {activities.map((item) => (
              <article className="mid-activity-card" key={item.title}>
                <img src={item.image} alt={item.title}/>
                <div><span>{item.icon}</span><strong>{item.title}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mid-faculty" id="faculty">
          <h2 className="mid-section-title">Faculty for this Stage</h2>
          <div className="mid-faculty-grid">
            {faculty.map((person, i) => (
              <article className="mid-faculty-card" key={i}>
                <div className={`mid-avatar ${person.color}`}>{person.initials}</div>
                <div><strong>{person.name}</strong><small>{person.role}</small></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mid-faq">
          <div className="mid-faq-title">
            <h2>Questions<br/>Parents Ask</h2>
            <span>❓</span>
          </div>
          <div className="mid-faq-list">
            {faqs.map(([question, answer], i) => (
              <article className={`mid-faq-item ${openFaq === i ? 'is-open' : ''}`} key={question}>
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
