import React, { useState } from 'react';
import { ChevronRight, Check, X, Shield, Cpu, BookOpen, Heart, ArrowUpRight } from 'lucide-react';
import campusImg from '../assets/campus.webp';
import studentsImg from '../assets/students.webp';
import labImg from '../assets/lab.webp';
import stemImg from '../assets/stem.webp';
import sportsImg from '../assets/sports.webp';
import artsImg from '../assets/arts.png';
import musicImg from '../assets/music.webp';
import sportsLifeImg from '../assets/sports-life.webp';
import communityImg from '../assets/community.webp';
import '../styles/InfrastructurePage.css';

const facilitiesData = [
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    image: studentsImg,
    description: 'Modern learning spaces equipped to support interactive teaching, collaborative learning, and technology-assisted education.',
    highlights: [
      'Interactive teaching environment',
      'Comfortable student seating',
      'Digital learning support',
      'Well-lit and ventilated classrooms'
    ]
  },
  {
    id: 'science-labs',
    title: 'Science Laboratories',
    image: labImg,
    description: 'State-of-the-art Physics, Chemistry, and Biology laboratories designed for hands-on experimentation, scientific inquiry, and rigorous practical learning.',
    highlights: [
      'Advanced scientific apparatus & safety gear',
      'Dedicated experiment workstations',
      'Supervised practical sessions',
      'STEM integration across grades'
    ]
  },
  {
    id: 'computer-lab',
    title: 'Computer Laboratory',
    image: stemImg,
    description: 'Advanced computer center with high-speed internet, modern computing hardware, and software tools to foster digital literacy and coding skills.',
    highlights: [
      'Latest generation computer systems',
      'High-speed secure broadband connection',
      'Coding & robotics stations',
      'Experienced technical guidance'
    ]
  },
  {
    id: 'library',
    title: 'Library & Reading Room',
    image: studentsImg,
    description: 'A vast repository of knowledge featuring extensive book collections, academic journals, reference materials, and peaceful reading zones.',
    highlights: [
      'Thousands of curated books & periodicals',
      'Quiet individual & group study desks',
      'Digital cataloging and research computers',
      'Inspiring, tranquil atmosphere'
    ]
  },
  {
    id: 'sports',
    title: 'Sports & Playground',
    image: sportsImg,
    description: 'Expansive outdoor and indoor sports facilities designed to promote physical fitness, teamwork, agility, and competitive spirit among students.',
    highlights: [
      'Professional basketball & football grounds',
      'Athletic running tracks',
      'Indoor games arena & coaching',
      'Dedicated trainers and safety protocols'
    ]
  },
  {
    id: 'art-spaces',
    title: 'Art & Creative Spaces',
    image: artsImg,
    description: 'Vibrant studios dedicated to visual arts, craft, sculpture, and design, allowing students to express their imagination without boundaries.',
    highlights: [
      'Professional art supplies & easels',
      'Pottery and craft workstations',
      'Exhibition display areas',
      'Guided creative mentorship'
    ]
  },
  {
    id: 'music-room',
    title: 'Music & Dance Room',
    image: musicImg,
    description: 'Acoustically treated studios equipped with traditional and Western instruments, vocal setups, and spacious flooring for classical and contemporary dance.',
    highlights: [
      'Wide range of musical instruments',
      'Professional sound & recording gear',
      'Dedicated practice studios',
      'Expert performing arts faculty'
    ]
  },
  {
    id: 'activity-rooms',
    title: 'Activity Rooms',
    image: communityImg,
    description: 'Versatile multi-purpose spaces designed for debates, quizzing, club meetings, yoga, and experiential learning workshops.',
    highlights: [
      'Flexible modular seating arrangements',
      'Audio-visual presentation equipment',
      'Club & society meeting hub',
      'Safe and engaging indoor environment'
    ]
  }
];

const galleryItems = [
  { title: 'School Building & Campus Exterior', image: campusImg, large: true },
  { title: 'Spacious Classrooms', image: studentsImg, large: false },
  { title: 'Library & Reading Room', image: studentsImg, large: false },
  { title: 'Science Laboratories', image: labImg, large: false },
  { title: 'Computer Laboratory', image: stemImg, large: true },
  { title: 'Sports Ground', image: sportsImg, large: false },
  { title: 'Indoor Activity Area', image: sportsLifeImg, large: false },
  { title: 'Art & Craft Room', image: artsImg, large: false },
  { title: 'Music & Dance Studio', image: musicImg, large: false },
  { title: 'Safe & Clean Campus Spaces', image: communityImg, large: true }
];

export function InfrastructurePage({ onNavigate }) {
  const [activeFacility, setActiveFacility] = useState(facilitiesData[0]);
  const [mobileActiveId, setMobileActiveId] = useState(facilitiesData[0].id);
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <div className="infra-page">
      <div className="infra-container">
        {/* Breadcrumb */}
        <div className="infra-breadcrumb">
          <button onClick={() => onNavigate('home')}>Home</button>
          <b>/</b>
          <button onClick={() => onNavigate('about')}>About Us</button>
          <b>/</b>
          <strong>Infrastructure</strong>
        </div>

        {/* Hero Section */}
        <div className="infra-hero">
          <div className="infra-hero-copy">
            <div className="infra-kicker">
              <span></span>
              CAMPUS & FACILITIES
            </div>
            <h1>A Campus Designed for Discovery</h1>
            <h2>Spaces That Inspire Learning, Creativity & Growth</h2>
            <p>
              At Grandeur School, every space is thoughtfully designed to create a safe, inspiring and enriching environment. From modern classrooms to activity areas, our campus supports learning, exploration and the all-round development of every student.
            </p>
          </div>
          <div className="infra-hero-image">
            <img src={campusImg} alt="Grandeur School Campus" />
          </div>
        </div>

        {/* Features Banner */}
        <div className="infra-features-banner">
          <div className="infra-feature-badge">
            <Shield />
            <span>Safe & Secure Campus</span>
          </div>
          <div className="infra-feature-badge">
            <Cpu />
            <span>Technology-Enabled Learning</span>
          </div>
          <div className="infra-feature-badge">
            <BookOpen />
            <span>Rich Learning Resources</span>
          </div>
          <div className="infra-feature-badge">
            <Heart />
            <span>Green & Healthy Environment</span>
          </div>
        </div>

        {/* Facilities Showcase */}
        <div className="infra-section">
          <div className="infra-section-title-wrap">
            <h2>Campus Facilities</h2>
            <div className="infra-underline"></div>
          </div>

          {/* Desktop Showcase */}
          <div className="infra-showcase infra-desktop-only" style={{ display: 'grid' }}>
            <div className="infra-tab-list">
              {facilitiesData.map((facility) => (
                <button
                  key={facility.id}
                  onClick={() => setActiveFacility(facility)}
                  className={`infra-tab-btn ${activeFacility.id === facility.id ? 'active' : ''}`}
                >
                  <span>{facility.title}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeFacility.id === facility.id ? 'translate-x-1' : ''}`} />
                </button>
              ))}
            </div>

            <div className="infra-tab-content">
              <div className="infra-tab-image">
                <img src={activeFacility.image} alt={activeFacility.title} />
              </div>
              <div className="infra-tab-details">
                <h3>{activeFacility.title}</h3>
                <p>"{activeFacility.description}"</p>
                <div className="infra-highlights">
                  {activeFacility.highlights.map((highlight, idx) => (
                    <div key={idx} className="infra-highlight-item">
                      <Check />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Accordion Showcase */}
          <div className="infra-mobile-only">
            {facilitiesData.map((facility) => {
              const isOpen = mobileActiveId === facility.id;
              return (
                <div key={facility.id} className="infra-accordion-item">
                  <button
                    onClick={() => setMobileActiveId(isOpen ? null : facility.id)}
                    className={`infra-accordion-header ${isOpen ? 'active' : ''}`}
                  >
                    <span>{facility.title}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="infra-accordion-body">
                      <div className="infra-accordion-image">
                        <img src={facility.image} alt={facility.title} />
                      </div>
                      <div className="infra-accordion-details">
                        <p>"{facility.description}"</p>
                        <div className="infra-highlights">
                          {facility.highlights.map((highlight, idx) => (
                            <div key={idx} className="infra-highlight-item">
                              <Check />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Campus Gallery */}
        <div className="infra-section">
          <div className="infra-section-title-wrap">
            <h2>Explore Our Campus</h2>
            <div className="infra-underline"></div>
            <p style={{ color: '#555', fontSize: '16px', marginTop: '8px' }}>
              Every corner of our campus is designed to support curiosity, comfort and meaningful learning.
            </p>
          </div>

          <div className="infra-gallery-grid">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className={`infra-gallery-card ${item.large ? 'large' : ''}`}
                onClick={() => setLightboxImage(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="infra-gallery-overlay">
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety & Student Comfort */}
        <div className="infra-section">
          <div className="infra-section-title-wrap">
            <h2>Designed Around Student Comfort & Safety</h2>
            <div className="infra-underline"></div>
            <p style={{ color: '#555', fontSize: '16px', marginTop: '8px' }}>
              We believe a great learning environment begins with the safety, comfort and well-being of every student.
            </p>
          </div>

          <div className="infra-features-banner" style={{ marginBottom: 0 }}>
            <div className="infra-feature-badge">
              <Shield />
              <span>Safe and Secure Campus (24/7 CCTV & Gated Security)</span>
            </div>
            <div className="infra-feature-badge">
              <Heart />
              <span>Clean & Hygienic Environment (Regular Sanitization)</span>
            </div>
            <div className="infra-feature-badge">
              <BookOpen />
              <span>Comfortable Learning Spaces (Ergonomic & Well-Ventilated)</span>
            </div>
            <div className="infra-feature-badge">
              <Cpu />
              <span>Student-Friendly Facilities (Inclusive & Accessible)</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="infra-cta-banner">
          <div className="infra-cta-copy">
            <h3>Explore Our Campus Facilities</h3>
            <p>Experience a safe, modern and student-friendly environment.</p>
          </div>
          <div className="infra-cta-actions">
            <button onClick={() => onNavigate('home')} className="infra-btn-primary">
              <span>Enquire Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button onClick={() => onNavigate('home')} className="infra-btn-outline">
              <span>Book a Visit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="infra-lightbox" onClick={() => setLightboxImage(null)}>
          <div className="infra-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="infra-lightbox-close" onClick={() => setLightboxImage(null)}>
              <X className="w-6 h-6" />
            </button>
            <img src={lightboxImage.image} alt={lightboxImage.title} />
            <div className="infra-lightbox-caption">{lightboxImage.title}</div>
          </div>
        </div>
      )}
    </div>
  );
}
