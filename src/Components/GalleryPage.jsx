import React, { useState } from 'react';
import { X } from 'lucide-react';
import campusImg from '../assets/campus.webp';
import studentsImg from '../assets/students.webp';
import labImg from '../assets/lab.webp';
import stemImg from '../assets/stem.webp';
import sportsImg from '../assets/sports.webp';
import musicImg from '../assets/music.webp';
import sportsLifeImg from '../assets/sports-life.webp';
import communityImg from '../assets/community.webp';
import primaryImg from '../assets/primary.webp';
import middleImg from '../assets/middle.png';
import '../styles/GalleryPage.css';

const galleryCategories = ["All", "Campus & Infrastructure", "Academics & Labs", "Sports & Athletics", "Cultural & Events", "Student Life"];

const galleryImages = [
  {
    id: 1,
    title: "Grandeur School Main Campus & Entrance",
    category: "Campus & Infrastructure",
    image: campusImg
  },
  {
    id: 2,
    title: "Interactive Smart Classroom Session",
    category: "Student Life",
    image: studentsImg
  },
  {
    id: 3,
    title: "Advanced Science Laboratory Experiment",
    category: "Academics & Labs",
    image: labImg
  },
  {
    id: 4,
    title: "Computer Lab & Digital Learning Center",
    category: "Academics & Labs",
    image: stemImg
  },
  {
    id: 5,
    title: "Outdoor Sports Ground & Football Field",
    category: "Sports & Athletics",
    image: sportsImg
  },
  {
    id: 6,
    title: "Primary Wing & Activity Area",
    category: "Campus & Infrastructure",
    image: primaryImg
  },
  {
    id: 7,
    title: "Music & Performing Arts Studio",
    category: "Cultural & Events",
    image: musicImg
  },
  {
    id: 8,
    title: "Indoor Games & Student Activities",
    category: "Sports & Athletics",
    image: sportsLifeImg
  },
  {
    id: 9,
    title: "Collaborative Student Community Space",
    category: "Student Life",
    image: communityImg
  },
  {
    id: 10,
    title: "Middle School Learning & Collaboration",
    category: "Student Life",
    image: middleImg
  }
];

export function GalleryPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="gallery-page">
      <div className="gallery-container">
        {/* Breadcrumb */}
        <div className="gallery-breadcrumb">
          <button onClick={() => onNavigate('home')}>Home</button>
          <b>/</b>
          <button onClick={() => onNavigate('home')}>Campus Life</button>
          <b>/</b>
          <strong>Gallery</strong>
        </div>

        {/* Hero Section */}
        <div className="gallery-hero">
          <div className="gallery-kicker">
            <span></span>
            CAMPUS GALLERY
          </div>
          <h1>Visual Journey Through Grandeur</h1>
          <h2>Capturing Moments, Milestones & Campus Life</h2>
          <p>
            Explore our vibrant campus life, state-of-the-art facilities, academic excellence, sports achievements, and joyful student moments through our photo gallery.
          </p>
        </div>

        {/* Filters */}
        <div className="gallery-filters">
          {galleryCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`gallery-filter-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredImages.map((item) => (
            <div
              key={item.id}
              className="gallery-item"
              onClick={() => setLightboxImage(item)}
            >
              <img src={item.image} alt={item.title} />
              <div className="gallery-item-overlay">
                <span className="gallery-tag">{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="gallery-lightbox" onClick={() => setLightboxImage(null)}>
          <div className="gallery-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-lightbox-close" onClick={() => setLightboxImage(null)}>
              <X className="w-6 h-6" />
            </button>
            <img src={lightboxImage.image} alt={lightboxImage.title} />
            <div className="gallery-lightbox-caption">{lightboxImage.title}</div>
          </div>
        </div>
      )}
    </div>
  );
}
