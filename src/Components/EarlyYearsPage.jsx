import React, { useState } from 'react';
import '../styles/EarlyYearsPage.css';

const photos = {
  hero: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=85',
  overview: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85',
  story: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=85',
  art: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=700&q=85',
  music: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=85',
  outdoor: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=700&q=85',
  nature: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=700&q=85'
};

const activities = [
  { title: 'Story Telling', icon: '▣', image: photos.story },
  { title: 'Art & Craft', icon: '✿', image: photos.art },
  { title: 'Music & Movement', icon: '♫', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=85' },
  { title: 'Outdoor Play', icon: '♧', image: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=700&q=85' },
  { title: 'Nature Exploration', icon: '⌕', image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=700&q=85' }
];

const faculty = [
  { name: 'Mrs. Nisha Agarwal', role: 'Head of Early Years', initials: 'NA', color: 'sage' },
  { name: 'Mrs. Vandana Goswami', role: 'Nursery Teacher (NTT)', initials: 'VG', color: 'rose' },
  { name: 'Mrs. Jayanti Chatterjee', role: 'VKG Teacher', initials: 'JC', color: 'gold' },
  { name: 'Mrs. Mamta Srivastava', role: 'Pre-Primary Teacher', initials: 'MS', color: 'blue' }
];

const faqs = [
  ['What is the admission age for Nursery?', 'Children are generally admitted to Nursery at the age prescribed by the school and applicable education guidelines. Please contact the admissions team for the current session criteria.'],
  ['What documents are required for admission?', 'Typically, parents are asked to provide the child’s birth certificate, photographs, address proof and previous school records, if applicable.'],
  ['Is there an entrance test for Early Years?', 'The school may conduct an age-appropriate interaction to understand the child’s readiness. It is designed to be friendly and stress-free.'],
  ['What are the school timings for Nursery – Class II?', 'Timings are shared by the school during the admission process and may vary by class and academic session.']
];

function Icon({ children }) { return <span className="ey-icon" aria-hidden="true">{children}</span>; }

export default function EarlyYearsPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(-1);
  return (
    <main className="ey-page pt-28">
      <div className="ey-container">
        <nav className="ey-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#075532] cursor-pointer">Home</button>
          <b>›</b>
          <button onClick={() => onNavigate('academics')} className="hover:text-[#075532] cursor-pointer">Academics</button>
          <b>›</b>
          <strong>Early Years</strong>
        </nav>

        <section className="ey-hero">
          <div className="ey-hero-copy">
            <div className="ey-kicker"><i /> NURSERY – CLASS II <i /></div>
            <h1>Early Years</h1>
            <h2>Where Learning Begins with Wonder</h2>
            <p>The Early Years are where children first meet school. In the Montessori spirit, learning here is hands-on, unhurried and led by the child’s own curiosity — with caring educators guiding every step.</p>
            <div className="ey-actions">
              <a className="ey-btn ey-btn-primary" href="#admissions" onClick={() => onNavigate('home')}>Enquire About Admission <span>→</span></a>
              <a className="ey-btn ey-btn-outline" href="#faculty">Book a Visit</a>
            </div>
          </div>
          <div className="ey-hero-image"><img src={photos.hero} alt="Young children learning together in a classroom" /></div>
        </section>

        <section className="ey-facts" aria-label="Early Years facts">
          <div className="ey-fact"><Icon>♧</Icon><div><small>Classes</small><strong>Nursery – Class II</strong></div></div>
          <div className="ey-fact"><Icon>▱</Icon><div><small>Board</small><strong>CBSE</strong></div></div>
          <div className="ey-fact"><Icon>♧</Icon><div><small>Student–Teacher Ratio</small><strong>1 : 15</strong></div></div>
          <div className="ey-fact"><Icon>▦</Icon><div><small>Age Group</small><strong>3 – 8 Years</strong></div></div>
        </section>

        <section className="ey-overview">
          <div className="ey-overview-image"><img src={photos.overview} alt="Teacher guiding young children during a classroom activity" /></div>
          <div className="ey-overview-copy">
            <h2 className="ey-section-title">Overview</h2>
            <p>Our Early Years program provides a joyful, safe and nurturing environment where children build a strong foundation for lifelong learning. Through play, exploration and real-life experiences, we help them develop curiosity, confidence, independence and essential life skills.</p>
            <div className="ey-values">
              <div><span>♧</span><strong>Holistic<br/>Development</strong></div>
              <div><span>♡</span><strong>Caring & Safe<br/>Environment</strong></div>
              <div><span>♧</span><strong>Curiosity &<br/>Creativity</strong></div>
              <div><span>♙</span><strong>Independence<br/>& Confidence</strong></div>
            </div>
          </div>
        </section>

        <section className="ey-two-panels">
          <article className="ey-panel ey-curriculum">
            <h2 className="ey-section-title">Curriculum</h2>
            <p>A balanced, child-centric curriculum that integrates language, numeracy, sensory learning, creative expression and real-world exploration, inspired by Montessori principles.</p>
            <div className="ey-subjects"><span>📖 Language & Literacy</span><span>▦ Number Sense</span><span>🎨 Art & Craft</span><span>♫ Music & Movement</span><span>🌱 Life Skills</span><span>◎ General Awareness</span></div>
          </article>
          <article className="ey-panel ey-teaching">
            <div className="ey-teaching-text"><h2 className="ey-section-title">How We Teach</h2><p>Our teaching is rooted in Montessori values — observe, guide, and let the child try, explore and discover at their own pace.</p>
              <ul><li>Activity-based and experiential learning</li><li>Hands-on materials and real-life experiences</li><li>Play as a powerful learning tool</li><li>Individual attention and gentle guidance</li></ul>
            </div>
            <div className="ey-toy" aria-hidden="true"><span className="ey-ring r1"/><span className="ey-ring r2"/><span className="ey-ring r3"/><span className="ey-toy-ball"/><span className="ey-toy-house">⌂</span></div>
          </article>
        </section>

        <section className="ey-activities">
          <div className="ey-section-heading"><div><h2 className="ey-section-title">Learning Beyond the Classroom</h2><p>A wide range of age-appropriate activities that nurture creativity, coordination,<br className="ey-desktop"/> teamwork and a love for learning.</p></div><a href="#activities">View All Activities <span>→</span></a></div>
          <div className="ey-activity-grid">{activities.map((item) => <article className="ey-activity-card" key={item.title}><img src={item.image} alt={item.title}/><div><span>{item.icon}</span><strong>{item.title}</strong></div></article>)}</div>
        </section>

        <section className="ey-faculty" id="faculty">
          <h2 className="ey-section-title">Faculty for this Stage</h2>
          <div className="ey-faculty-grid">{faculty.map((person, i) => <article className="ey-faculty-card" key={i}><div className={`ey-avatar ${person.color}`}>{person.initials}</div><div><strong>{person.name}</strong><small>{person.role}</small></div></article>)}</div>
        </section>

        <section className="ey-faq">
          <div className="ey-faq-title"><h2>Questions<br/>Parents Ask</h2><span>♧</span></div>
          <div className="ey-faq-list">{faqs.map(([question, answer], i) => <article className={`ey-faq-item ${openFaq === i ? 'is-open' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{question}</span><b>{openFaq === i ? '−' : '+'}</b></button>{openFaq === i && <p>{answer}</p>}</article>)}</div>
        </section>
      </div>
    </main>
  );
}
