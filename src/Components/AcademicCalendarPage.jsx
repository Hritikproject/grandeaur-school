import React from 'react';
import { Download, Calendar, Clock, BookOpen, Award, ArrowUpRight } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import '../styles/AcademicCalendarPage.css';

const termDetails = [
  { term: 'Term I', duration: '1 April 2025 – 30 September 2025', workingDays: '≈ 110 Days' },
  { term: 'Term II', duration: '1 October 2025 – 31 March 2026', workingDays: '≈ 110 Days' },
  { term: 'Total', duration: '1 April 2025 – 31 March 2026', workingDays: '≈ 220 Days', isTotal: true }
];

const holidays = [
  { breakName: 'Summer Break', from: '16 May 2025', to: '30 June 2025', duration: '46 Days' },
  { breakName: 'Autumn Break', from: '20 October 2025', to: '24 October 2025', duration: '5 Days' },
  { breakName: 'Winter Break', from: '25 December 2025', to: '2 January 2026', duration: '9 Days' },
  { breakName: 'Spring Break', from: '14 March 2026', to: '20 March 2026', duration: '7 Days' }
];

const examinations = [
  { assessment: 'Periodic Assessment I', classes: 'III – XII', dates: '15 July 2025 – 22 July 2025', mode: 'Written' },
  { assessment: 'Half-Yearly Examination', classes: 'III – XII', dates: '15 September 2025 – 27 September 2025', mode: 'Written' },
  { assessment: 'Periodic Assessment II', classes: 'III – XII', dates: '10 December 2025 – 17 December 2025', mode: 'Written' },
  { assessment: 'Annual Examination', classes: 'III – XII', dates: '2 March 2026 – 14 March 2026', mode: 'Written' },
  { assessment: 'Result Declaration', classes: 'III – XII', dates: '28 March 2026', mode: 'Report Card' }
];

const eventsPart1 = [
  { month: 'April 2025', event: 'Investiture Ceremony' },
  { month: 'August 2025', event: 'Annual Sports Meet' },
  { month: 'September 2025', event: 'Literary & Cultural Fest' }
];

const eventsPart2 = [
  { month: 'November 2025', event: "Children's Day Celebration" },
  { month: 'January 2026', event: 'Science & Innovation Fair' },
  { month: 'February 2026', event: 'Annual Day' }
];

export default function AcademicCalendarPage({ onNavigate }) {
  const downloadPDF = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();

    // Primary Colors
    const darkGreen = [6, 77, 45];
    const maroon = [165, 22, 39];
    const darkText = [36, 36, 36];
    const lightBg = [252, 248, 241];

    // Header Banner
    doc.setFillColor(darkGreen[0], darkGreen[1], darkGreen[2]);
    doc.rect(0, 0, pageWidth, 28, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('times', 'bold');
    doc.setFontSize(18);
    doc.text('GRANDEAUR SCHOOL', 14, 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('Academic Calendar 2025–26 | Official Document', 14, 20);

    // Title Section
    doc.setTextColor(darkGreen[0], darkGreen[1], darkGreen[2]);
    doc.setFont('times', 'bold');
    doc.setFontSize(16);
    doc.text('ACADEMIC CALENDAR 2025–26', 14, 38);

    doc.setTextColor(maroon[0], maroon[1], maroon[2]);
    doc.setFont('times', 'italic');
    doc.setFontSize(12);
    doc.text('A Year of Learning, Growth and Enrichment', 14, 45);

    // Overview Stats
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.roundedRect(14, 50, pageWidth - 28, 16, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(darkText[0], darkText[1], darkText[2]);
    doc.text('Session: 2025–26', 18, 60);
    doc.text('Working Days: ≈ 220 Days', 68, 60);
    doc.text('Terms: Two Terms', 125, 60);
    doc.text('Assessments: Periodic & Term-wise', 160, 60);

    let currentY = 74;

    // Table 1: Term Details
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(darkGreen[0], darkGreen[1], darkGreen[2]);
    doc.text('Academic Term Details', 14, currentY);
    currentY += 4;

    doc.autoTable({
      startY: currentY,
      head: [['Term', 'Duration', 'Working Days']],
      body: termDetails.map(t => [t.term, t.duration, t.workingDays]),
      theme: 'grid',
      headStyles: { fillColor: darkGreen, font: 'times', fontStyle: 'bold', fontSize: 10 },
      bodyStyles: { font: 'helvetica', fontSize: 9, textColor: darkText },
      alternateRowStyles: { fillColor: [255, 253, 249] },
      margin: { left: 14, right: 14 }
    });

    currentY = doc.lastAutoTable.finalY + 10;

    // Table 2: Holidays & Breaks
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(darkGreen[0], darkGreen[1], darkGreen[2]);
    doc.text('Holidays & Breaks', 14, currentY);
    currentY += 4;

    doc.autoTable({
      startY: currentY,
      head: [['Break', 'From', 'To', 'Duration']],
      body: holidays.map(h => [h.breakName, h.from, h.to, h.duration]),
      theme: 'grid',
      headStyles: { fillColor: darkGreen, font: 'times', fontStyle: 'bold', fontSize: 10 },
      bodyStyles: { font: 'helvetica', fontSize: 9, textColor: darkText },
      alternateRowStyles: { fillColor: [255, 253, 249] },
      margin: { left: 14, right: 14 }
    });

    currentY = doc.lastAutoTable.finalY + 10;

    // Check if we need a new page for Examination Schedule
    if (currentY > 220) {
      doc.addPage();
      currentY = 20;
    }

    // Table 3: Examination Schedule
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(darkGreen[0], darkGreen[1], darkGreen[2]);
    doc.text('Examination Schedule', 14, currentY);
    currentY += 4;

    doc.autoTable({
      startY: currentY,
      head: [['Assessment', 'Classes', 'Tentative Dates', 'Mode']],
      body: examinations.map(e => [e.assessment, e.classes, e.dates, e.mode]),
      theme: 'grid',
      headStyles: { fillColor: darkGreen, font: 'times', fontStyle: 'bold', fontSize: 10 },
      bodyStyles: { font: 'helvetica', fontSize: 9, textColor: darkText },
      alternateRowStyles: { fillColor: [255, 253, 249] },
      margin: { left: 14, right: 14 }
    });

    currentY = doc.lastAutoTable.finalY + 10;

    if (currentY > 210) {
      doc.addPage();
      currentY = 20;
    }

    // Table 4: Major School Events
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(darkGreen[0], darkGreen[1], darkGreen[2]);
    doc.text('Major School Events', 14, currentY);
    currentY += 4;

    const allEvents = [
      ['April 2025', 'Investiture Ceremony', 'November 2025', "Children's Day Celebration"],
      ['August 2025', 'Annual Sports Meet', 'January 2026', 'Science & Innovation Fair'],
      ['September 2025', 'Literary & Cultural Fest', 'February 2026', 'Annual Day']
    ];

    doc.autoTable({
      startY: currentY,
      head: [['Month', 'Key Events', 'Month', 'Key Events']],
      body: allEvents,
      theme: 'grid',
      headStyles: { fillColor: darkGreen, font: 'times', fontStyle: 'bold', fontSize: 10 },
      bodyStyles: { font: 'helvetica', fontSize: 9, textColor: darkText },
      alternateRowStyles: { fillColor: [255, 253, 249] },
      margin: { left: 14, right: 14 }
    });

    currentY = doc.lastAutoTable.finalY + 12;

    // Note box at bottom
    doc.setFillColor(252, 248, 241);
    doc.setDrawColor(221, 215, 204);
    doc.roundedRect(14, currentY, pageWidth - 28, 16, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(maroon[0], maroon[1], maroon[2]);
    doc.text('Note:', 18, currentY + 10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(50, 50, 50);
    doc.text('Dates are tentative and may be subject to change. Any updates will be communicated to parents in advance.', 28, currentY + 10);

    // Save PDF
    doc.save('Grandeaur_School_Academic_Calendar_2025-26.pdf');
  };

  return (
    <main className="cal-page pt-28">
      <div className="cal-container">
        {/* Breadcrumb */}
        <nav className="cal-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#064B2D] cursor-pointer">Home</button>
          <b>›</b>
          <button onClick={() => onNavigate('academics')} className="hover:text-[#064B2D] cursor-pointer">Academics</button>
          <b>›</b>
          <strong>Academic Calendar</strong>
        </nav>

        {/* Hero Section */}
        <section className="cal-hero">
          <div className="cal-hero-copy">
            <div className="cal-kicker">
              <span />
              ACADEMIC PLANNING
            </div>
            <h1>Academic Calendar</h1>
            <h2>A Year of Learning, Growth and Enrichment</h2>
            <p>
              A comprehensive calendar highlighting the academic terms, key dates, examinations, holidays and major school events for the academic session.
            </p>
            <div className="cal-hero-actions">
              <button onClick={downloadPDF} className="cal-download-btn cursor-pointer">
                <Download size={16} />
                <span>Download Academic Calendar (PDF)</span>
              </button>
            </div>
          </div>

          <div className="cal-hero-image">
            <img
              src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=85"
              alt="Academic desk calendar and study setup"
            />
          </div>
        </section>

        {/* Academic Session Overview Panel */}
        <div className="cal-overview-panel">
          <div className="cal-overview-item">
            <span className="cal-overview-label">Academic Session</span>
            <strong className="cal-overview-value">2025 – 26</strong>
          </div>
          <div className="cal-overview-item">
            <span className="cal-overview-label">Working Days</span>
            <strong className="cal-overview-value">≈ 220 Days</strong>
          </div>
          <div className="cal-overview-item">
            <span className="cal-overview-label">Terms</span>
            <strong className="cal-overview-value">Two Terms</strong>
          </div>
          <div className="cal-overview-item">
            <span className="cal-overview-label">Assessments</span>
            <strong className="cal-overview-value">Periodic & Term-wise</strong>
          </div>
        </div>

        {/* Academic Term Details & Holidays & Breaks */}
        <div className="cal-grid-2">
          {/* Term Details */}
          <section className="cal-section">
            <div className="cal-section-title-wrap">
              <h2>Academic Term Details</h2>
              <div className="cal-underline" />
            </div>
            <div className="cal-table-wrapper">
              <table className="cal-table">
                <thead>
                  <tr>
                    <th>Term</th>
                    <th>Duration</th>
                    <th>Working Days</th>
                  </tr>
                </thead>
                <tbody>
                  {termDetails.map((row, idx) => (
                    <tr key={idx} className={row.isTotal ? 'cal-total-row' : ''}>
                      <td className="font-bold text-[#064B2D]">{row.term}</td>
                      <td>{row.duration}</td>
                      <td>{row.workingDays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Holidays & Breaks */}
          <section className="cal-section">
            <div className="cal-section-title-wrap">
              <h2>Holidays & Breaks</h2>
              <div className="cal-underline" />
            </div>
            <div className="cal-table-wrapper">
              <table className="cal-table">
                <thead>
                  <tr>
                    <th>Break</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {holidays.map((row, idx) => (
                    <tr key={idx}>
                      <td className="font-bold text-[#064B2D]">{row.breakName}</td>
                      <td>{row.from}</td>
                      <td>{row.to}</td>
                      <td>{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Examination Schedule */}
        <section className="cal-section">
          <div className="cal-section-title-wrap">
            <h2>Examination Schedule</h2>
            <div className="cal-underline" />
          </div>
          <div className="cal-table-wrapper">
            <table className="cal-table">
              <thead>
                <tr>
                  <th style={{ width: '32%' }}>Assessment</th>
                  <th style={{ width: '15%' }}>Classes</th>
                  <th style={{ width: '38%' }}>Tentative Dates</th>
                  <th style={{ width: '15%' }}>Mode</th>
                </tr>
              </thead>
              <tbody>
                {examinations.map((row, idx) => (
                  <tr key={idx}>
                    <td className="font-bold text-[#064B2D]">{row.assessment}</td>
                    <td>{row.classes}</td>
                    <td>{row.dates}</td>
                    <td>{row.mode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Major School Events */}
        <section className="cal-section">
          <div className="cal-section-title-wrap">
            <h2>Major School Events</h2>
            <div className="cal-underline" />
          </div>
          <div className="cal-grid-2">
            {/* Events Table 1 */}
            <div className="cal-table-wrapper">
              <table className="cal-table">
                <thead>
                  <tr>
                    <th style={{ width: '40%' }}>Month</th>
                    <th style={{ width: '60%' }}>Key Events</th>
                  </tr>
                </thead>
                <tbody>
                  {eventsPart1.map((row, idx) => (
                    <tr key={idx}>
                      <td className="font-bold text-[#064B2D]">{row.month}</td>
                      <td>{row.event}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Events Table 2 */}
            <div className="cal-table-wrapper">
              <table className="cal-table">
                <thead>
                  <tr>
                    <th style={{ width: '40%' }}>Month</th>
                    <th style={{ width: '60%' }}>Key Events</th>
                  </tr>
                </thead>
                <tbody>
                  {eventsPart2.map((row, idx) => (
                    <tr key={idx}>
                      <td className="font-bold text-[#064B2D]">{row.month}</td>
                      <td>{row.event}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Important Note Box */}
        <div className="cal-note-box">
          <p>
            <strong className="text-[#A51627]">Note:</strong> Dates are tentative and may be subject to change. Any updates will be communicated to parents in advance.
          </p>
        </div>
      </div>
    </main>
  );
}
