import React, { useState } from 'react';
import {
  Calendar, MessageSquare, User, Phone, Mail, Clock, BookOpen,
  CheckCircle2, ChevronDown, ArrowRight, MapPin, PhoneCall
} from 'lucide-react';
import campusImg from '../assets/campus.webp';
import '../styles/CampusTourPage.css';

const classOptions = [
  'Nursery', 'LKG', 'UKG', 'Class I', 'Class II', 'Class III',
  'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII',
  'Class IX', 'Class X', 'Class XI', 'Class XII'
];

const timeSlots = [
  '09:00 AM – 10:00 AM',
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 01:00 PM',
  '02:00 PM – 03:00 PM',
  '03:00 PM – 04:00 PM'
];

const enquiryTopics = [
  'Admission Process', 'Fee Structure', 'Curriculum',
  'School Facilities', 'Transport Facility', 'Academic Information',
  'General Enquiry', 'Other'
];

export function CampusTourPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('tour'); // 'tour' or 'enquiry'
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Tour Form State
  const [tourForm, setTourForm] = useState({
    parentName: '',
    contactNumber: '',
    email: '',
    childName: '',
    classInterested: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
    consent: false
  });

  // Enquiry Form State
  const [enquiryForm, setEnquiryForm] = useState({
    parentName: '',
    contactNumber: '',
    email: '',
    childName: '',
    classInterested: '',
    enquiryTopic: '',
    message: '',
    consent: false
  });

  const handleTourSubmit = (e) => {
    e.preventDefault();
    if (!tourForm.parentName || !tourForm.contactNumber || !tourForm.childName || !tourForm.classInterested || !tourForm.preferredDate || !tourForm.preferredTime) {
      alert('Please fill in all required fields.');
      return;
    }
    setSuccessMessage('Thank you for booking a campus tour! Our admissions team will contact you shortly to confirm your visit.');
    setSubmitted(true);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!enquiryForm.parentName || !enquiryForm.contactNumber || !enquiryForm.email || !enquiryForm.classInterested || !enquiryForm.enquiryTopic || !enquiryForm.message) {
      alert('Please fill in all required fields.');
      return;
    }
    setSuccessMessage('Thank you for your enquiry! Our admissions team will review your message and get back to you promptly.');
    setSubmitted(true);
  };

  return (
    <div className="campus-page">
      <div className="campus-container">
        {/* Breadcrumb */}
        <div className="campus-breadcrumb">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</button>
          <b>/</b>
          <span>Admissions</span>
          <b>/</b>
          <strong>Campus Tour & Enquiry</strong>
        </div>

        {/* Hero Section */}
        <div className="campus-hero">
          <div className="campus-hero-copy">
            <div className="campus-kicker">
              <span></span>
              ADMISSIONS 2027–28
            </div>
            <h1>
              Campus Tour <span className="gold-amp">&</span> Enquiry
            </h1>
            <p>
              Visit our campus, explore our learning environment and get answers to your admission queries from our team.
            </p>
          </div>
          <div className="campus-hero-image">
            <img src={campusImg} alt="Grandeur School Campus" />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="campus-tabs-wrapper">
          <div className="campus-tabs">
            <button
              className={`campus-tab-btn ${activeTab === 'tour' ? 'active' : ''}`}
              onClick={() => { setActiveTab('tour'); setSubmitted(false); }}
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Campus Tour</span>
            </button>
            <button
              className={`campus-tab-btn ${activeTab === 'enquiry' ? 'active' : ''}`}
              onClick={() => { setActiveTab('enquiry'); setSubmitted(false); }}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send an Enquiry</span>
            </button>
          </div>
        </div>

        {/* Main Two-Column Layout */}
        <div className="campus-main-grid">
          {/* Left Column: Dynamic Form */}
          <div className="campus-form-card">
            {submitted ? (
              <div className="campus-success-box">
                <div className="campus-success-icon">✓</div>
                <h3>Request Received Successfully!</h3>
                <p>{successMessage}</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="campus-submit-btn"
                  style={{ maxWidth: '220px', marginTop: '12px' }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : activeTab === 'tour' ? (
              <>
                <div className="campus-form-header">
                  <h2>Book a Campus Tour</h2>
                  <p>Schedule a visit and experience Grandeur School in person.</p>
                </div>

                <form className="campus-form" onSubmit={handleTourSubmit}>
                  <div className="campus-field">
                    <label>Parent / Guardian Name <span className="required">*</span></label>
                    <div className="campus-input-wrap">
                      <User className="campus-input-icon" />
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        className="campus-input"
                        value={tourForm.parentName}
                        onChange={(e) => setTourForm({...tourForm, parentName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="campus-form-row">
                    <div className="campus-field">
                      <label>Contact Number <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <Phone className="campus-input-icon" />
                        <input
                          type="tel"
                          required
                          placeholder="Enter mobile number"
                          className="campus-input"
                          value={tourForm.contactNumber}
                          onChange={(e) => setTourForm({...tourForm, contactNumber: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="campus-field">
                      <label>Email Address <span style={{ color: '#7a6c62', fontWeight: 400 }}>(Optional)</span></label>
                      <div className="campus-input-wrap">
                        <Mail className="campus-input-icon" />
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="campus-input"
                          value={tourForm.email}
                          onChange={(e) => setTourForm({...tourForm, email: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="campus-form-row">
                    <div className="campus-field">
                      <label>Child's Name <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <User className="campus-input-icon" />
                        <input
                          type="text"
                          required
                          placeholder="Enter child's name"
                          className="campus-input"
                          value={tourForm.childName}
                          onChange={(e) => setTourForm({...tourForm, childName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="campus-field">
                      <label>Class Interested In <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <BookOpen className="campus-input-icon" />
                        <select
                          required
                          className="campus-select"
                          value={tourForm.classInterested}
                          onChange={(e) => setTourForm({...tourForm, classInterested: e.target.value})}
                        >
                          <option value="">Choose a class</option>
                          {classOptions.map((cls, idx) => (
                            <option key={idx} value={cls}>{cls}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="campus-form-row">
                    <div className="campus-field">
                      <label>Preferred Date <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <Calendar className="campus-input-icon" />
                        <input
                          type="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="campus-input"
                          value={tourForm.preferredDate}
                          onChange={(e) => setTourForm({...tourForm, preferredDate: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="campus-field">
                      <label>Preferred Time <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <Clock className="campus-input-icon" />
                        <select
                          required
                          className="campus-select"
                          value={tourForm.preferredTime}
                          onChange={(e) => setTourForm({...tourForm, preferredTime: e.target.value})}
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((slot, idx) => (
                            <option key={idx} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="campus-field">
                    <label>Additional Message <span style={{ color: '#7a6c62', fontWeight: 400 }}>(Optional)</span></label>
                    <textarea
                      placeholder="Write your message here..."
                      className="campus-textarea"
                      value={tourForm.message}
                      onChange={(e) => setTourForm({...tourForm, message: e.target.value})}
                    ></textarea>
                  </div>

                  <label className="campus-checkbox-label">
                    <input
                      type="checkbox"
                      checked={tourForm.consent}
                      onChange={(e) => setTourForm({...tourForm, consent: e.target.checked})}
                    />
                    <span>I agree to be contacted by the school for admissions and campus visit updates.</span>
                  </label>

                  <button type="submit" className="campus-submit-btn">
                    <Calendar className="w-5 h-5" />
                    <span>Request a Campus Visit</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="campus-form-header">
                  <h2>Send an Enquiry</h2>
                  <p>Tell us what you would like to know. Our admissions team will get back to you.</p>
                </div>

                <form className="campus-form" onSubmit={handleEnquirySubmit}>
                  <div className="campus-field">
                    <label>Parent / Guardian Name <span className="required">*</span></label>
                    <div className="campus-input-wrap">
                      <User className="campus-input-icon" />
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        className="campus-input"
                        value={enquiryForm.parentName}
                        onChange={(e) => setEnquiryForm({...enquiryForm, parentName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="campus-form-row">
                    <div className="campus-field">
                      <label>Contact Number <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <Phone className="campus-input-icon" />
                        <input
                          type="tel"
                          required
                          placeholder="Enter mobile number"
                          className="campus-input"
                          value={enquiryForm.contactNumber}
                          onChange={(e) => setEnquiryForm({...enquiryForm, contactNumber: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="campus-field">
                      <label>Email Address <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <Mail className="campus-input-icon" />
                        <input
                          type="email"
                          required
                          placeholder="Enter your email"
                          className="campus-input"
                          value={enquiryForm.email}
                          onChange={(e) => setEnquiryForm({...enquiryForm, email: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="campus-form-row">
                    <div className="campus-field">
                      <label>Child's Name <span style={{ color: '#7a6c62', fontWeight: 400 }}>(Optional)</span></label>
                      <div className="campus-input-wrap">
                        <User className="campus-input-icon" />
                        <input
                          type="text"
                          placeholder="Enter child's name"
                          className="campus-input"
                          value={enquiryForm.childName}
                          onChange={(e) => setEnquiryForm({...enquiryForm, childName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="campus-field">
                      <label>Class Interested In <span className="required">*</span></label>
                      <div className="campus-input-wrap">
                        <BookOpen className="campus-input-icon" />
                        <select
                          required
                          className="campus-select"
                          value={enquiryForm.classInterested}
                          onChange={(e) => setEnquiryForm({...enquiryForm, classInterested: e.target.value})}
                        >
                          <option value="">Choose a class</option>
                          {classOptions.map((cls, idx) => (
                            <option key={idx} value={cls}>{cls}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="campus-field">
                    <label>Enquiry Regarding <span className="required">*</span></label>
                    <div className="campus-input-wrap">
                      <MessageSquare className="campus-input-icon" />
                      <select
                        required
                        className="campus-select"
                        value={enquiryForm.enquiryTopic}
                        onChange={(e) => setEnquiryForm({...enquiryForm, enquiryTopic: e.target.value})}
                      >
                        <option value="">Select enquiry topic</option>
                        {enquiryTopics.map((topic, idx) => (
                          <option key={idx} value={topic}>{topic}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="campus-field">
                    <label>Your Message <span className="required">*</span></label>
                    <textarea
                      required
                      placeholder="Tell us what you would like to know..."
                      className="campus-textarea"
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm({...enquiryForm, message: e.target.value})}
                    ></textarea>
                  </div>

                  <label className="campus-checkbox-label">
                    <input
                      type="checkbox"
                      checked={enquiryForm.consent}
                      onChange={(e) => setEnquiryForm({...enquiryForm, consent: e.target.checked})}
                    />
                    <span>I agree to be contacted by Grandeur School regarding my enquiry.</span>
                  </label>

                  <button type="submit" className="campus-submit-btn">
                    <MessageSquare className="w-5 h-5" />
                    <span>Submit Enquiry</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Right Column: Fixed Sidebar Information Cards */}
          <div className="campus-sidebar">
            {/* What Happens Next Card */}
            <div className="campus-info-card">
              <h3>What Happens Next</h3>
              <p className="campus-info-subtitle">A simple step-by-step guidance path.</p>

              <div className="campus-steps">
                <div className="campus-step-item">
                  <div className="campus-step-num">1</div>
                  <div className="campus-step-content">
                    <h4>We will call you back</h4>
                    <p>Our admission team will contact you shortly.</p>
                  </div>
                </div>

                <div className="campus-step-item">
                  <div className="campus-step-num">2</div>
                  <div className="campus-step-content">
                    <h4>Visit the campus</h4>
                    <p>Explore the classrooms and campus facilities.</p>
                  </div>
                </div>

                <div className="campus-step-item">
                  <div className="campus-step-num">3</div>
                  <div className="campus-step-content">
                    <h4>Get admission guidance</h4>
                    <p>Receive details on the admission process, curriculum and fee structure.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prefer to Talk? Card */}
            <div className="campus-info-card">
              <h3>Prefer to Talk?</h3>
              <p className="campus-info-subtitle">Our admissions team is here to help you.</p>

              <div className="campus-contact-list">
                <div className="campus-contact-item">
                  <div className="campus-contact-icon">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '11.5px', color: '#7a6c62' }}>Call Us Anytime</span>
                    <a href="tel:+917983887676">+91 79838 87676</a>
                  </div>
                </div>

                <div className="campus-contact-item">
                  <div className="campus-contact-icon">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '11.5px', color: '#7a6c62' }}>Email Us</span>
                    <a href="mailto:admissions@grandeurschool.in">admissions@grandeurschool.in</a>
                  </div>
                </div>

                <div className="campus-contact-item">
                  <div className="campus-contact-icon">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '11.5px', color: '#7a6c62' }}>Campus Address</span>
                    <span>Grandeur School, Rajpur Road, Dehradun, Uttarakhand – 248001</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => { setActiveTab('enquiry'); setSubmitted(false); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
                className="campus-switch-link"
              >
                <span>Send an Enquiry Instead</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
