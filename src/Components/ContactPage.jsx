import React, { useState } from 'react';
import { Headset, Phone, Mail, Clock, Send, MapPin, Navigation } from 'lucide-react';
import '../styles/ContactPage.css';

export function ContactPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    emailAddress: '',
    enquiryRegarding: 'General Enquiry',
    message: '',
    agreeConsent: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.contactNumber || !formData.emailAddress || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!formData.agreeConsent) {
      setError('Please agree that the school may contact you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <main className="contact-page pt-28 pb-20 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-12">

        {/* Breadcrumb */}
        <nav className="contact-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#075C35] cursor-pointer">Home</button>
          <span>›</span>
          <strong>Contact Us</strong>
        </nav>

        {/* Header Section */}
        <div className="contact-header-section mb-12">
          <div className="contact-kicker">
            <span /> GET IN TOUCH <span />
          </div>
          <h1 className="contact-title">
            Contact <span className="text-[#075C35]">Us</span>
          </h1>
          <p className="contact-subtitle">
            Questions about admissions or the school? Call, write or visit us. We&apos;re here to help.
          </p>
        </div>

        {/* 4 Contact Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

          {/* Card 1 */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <Headset className="w-6 h-6" />
            </div>
            <div className="contact-card-divider" />
            <div className="contact-card-content">
              <h3>Admissions Helpline</h3>
              <a href="tel:+917983887676">+91 79838 87676</a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <Phone className="w-6 h-6" />
            </div>
            <div className="contact-card-divider" />
            <div className="contact-card-content">
              <h3>School Phone</h3>
              <a href="tel:+911352765675">+91 135 276 5675</a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <Mail className="w-6 h-6" />
            </div>
            <div className="contact-card-divider" />
            <div className="contact-card-content">
              <h3>Email Us</h3>
              <a href="mailto:admissions@grandeurschool.in">admissions@grandeurschool.in</a>
            </div>
          </div>

          {/* Card 4 */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <Clock className="w-6 h-6" />
            </div>
            <div className="contact-card-divider" />
            <div className="contact-card-content">
              <h3>Office Hours</h3>
              <p>Mon – Sat: 9:00 AM – 5:00 PM<br />Sunday: Closed</p>
            </div>
          </div>

        </div>

        {/* Two Column Layout: Form & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Send Us a Message Form (48% approx -> col-span-6 or 6/12) */}
          <div className="lg:col-span-6 contact-panel">
            <div className="contact-panel-header">
              <h2>Send Us a Message</h2>
              <span className="contact-underline" />
            </div>
            <p className="contact-panel-desc">
              Fill in your details and our admissions team will get back to you shortly.
            </p>

            {submitted ? (
              <div className="contact-success-box">
                <h3>Thank You!</h3>
                <p>Your message has been successfully sent. Our admissions team will get in touch with you shortly.</p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ fullName: '', contactNumber: '', emailAddress: '', enquiryRegarding: 'General Enquiry', message: '', agreeConsent: false }); }}
                  className="mt-4 px-6 py-2.5 bg-[#075C35] text-white rounded-full font-semibold text-sm cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {error && <div className="contact-error-msg">{error}</div>}

                <div className="form-group">
                  <label>Your Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Contact Number *</label>
                    <input
                      type="tel"
                      name="contactNumber"
                      placeholder="Enter contact number"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="emailAddress"
                      placeholder="Enter email address"
                      value={formData.emailAddress}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Enquiry Regarding *</label>
                  <select
                    name="enquiryRegarding"
                    value={formData.enquiryRegarding}
                    onChange={handleChange}
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Admission Enquiry">Admission Enquiry</option>
                    <option value="Fee Structure">Fee Structure</option>
                    <option value="Academic Information">Academic Information</option>
                    <option value="Campus Facilities">Campus Facilities</option>
                    <option value="Campus Visit">Campus Visit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Your Message *</label>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="form-consent">
                  <label className="checkbox-container">
                    <input
                      type="checkbox"
                      name="agreeConsent"
                      checked={formData.agreeConsent}
                      onChange={handleChange}
                    />
                    <span className="checkmark"></span>
                    <span>I agree that the school may contact me about this message.</span>
                  </label>
                </div>

                <button type="submit" className="contact-submit-btn cursor-pointer">
                  <span>Send Message</span>
                  <Send className="w-4 h-4 ml-2" />
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Find Us on Map (52% approx -> col-span-6) */}
          <div className="lg:col-span-6 contact-panel">
            <div className="contact-panel-header">
              <h2>Find Us on Map</h2>
              <span className="contact-underline" />
            </div>
            <p className="contact-panel-desc">
              Visit our campus and experience the Grandeur School difference.
            </p>

            {/* Map Container */}
            <div className="contact-map-wrapper">
              <iframe
                title="Grandeur School Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.4851965552394!2d78.0415!3d30.3565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDIxJzIzLjQiTiA3OMKwMjInMjkuNCJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                width="1000"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              {/* Map Info Pin Card overlay */}
              <div className="map-pin-card">
                <div className="map-pin-icon">🎓</div>
                <div>
                  <strong>Grandeur School</strong>
                  <p>Rajpur Road, Dehradun,<br />Uttarakhand – 248001</p>
                </div>
              </div>
            </div>

            {/* Location Info Row Below Map */}
            <div className="contact-location-footer">
              <div className="contact-location-info">
                <div className="location-circle-icon">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <strong>Grandeur School</strong>
                  <p>Rajpur Road, Dehradun, Uttarakhand – 248001</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Grandeur+School+Rajpur+Road+Dehradun"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-directions-btn"
              >
                <Navigation className="w-4 h-4 mr-1.5" />
                Get Directions
              </a>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
