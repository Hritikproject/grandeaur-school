import React, { useState, useEffect } from "react";
import { Search, ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

export function Navbar({ onOpenAdmissions, activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);
  const [mobileCampusOpen, setMobileCampusOpen] = useState(false);
  const [mobileAdmissionsOpen, setMobileAdmissionsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      if (window.lenis) window.lenis.stop();
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
      if (window.lenis) window.lenis.start();
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
      if (window.lenis) window.lenis.start();
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#fbf8f5] ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      {/* Top Utility Announcement Bar */}
      <div className={`bg-[#03452A] text-white text-xs py-2 px-4 sm:px-6 lg:px-8 transition-all duration-300 hidden sm:block ${scrolled ? 'h-0 overflow-hidden py-0 opacity-0' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:+917983887676" className="flex items-center gap-1.5 hover:text-[#D9B64A] transition-colors">
              <span>📞</span> +91 79838 87676
            </a>
            <a href="mailto:admissions@grandeurschool.in" className="flex items-center gap-1.5 hover:text-[#D9B64A] transition-colors">
              <span>✉️</span> admissions@grandeurschool.in
            </a>
          </div>
          <div className="flex items-center gap-6 font-medium text-slate-200">
            <span>School Code: 70906</span>
            <span>Affiliation No. 2130230</span>
          </div>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 transition-all duration-300 ${scrolled ? 'py-2.5' : 'py-3'}`}>

        {/* Logo */}
        <div className="flex-shrink-0 scale-[0.78] sm:scale-100 origin-left">
          <Logo onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        </div>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <button
            onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className={`text-sm font-semibold transition-colors relative py-1 ${activePage === 'home' ? 'text-[#990000] font-bold' : 'text-slate-800 hover:text-[#990000]'}`}
          >
            Home
            {activePage === 'home' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#990000] rounded-full"></span>}
          </button>
          <div className="relative group cursor-pointer py-2">
            <button
              onClick={() => {
                onNavigate('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex items-center gap-1 text-sm font-semibold transition-colors bg-transparent border-none cursor-pointer ${['about', 'founder-message', 'principal-message'].includes(activePage) ? 'text-[#990000] font-bold' : 'text-slate-800 hover:text-[#990000]'}`}
            >
              <span>About Us</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>

            {/* Dropdown Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-3 px-2 flex flex-col gap-1">
                {[
                  { name: "Founder's Message", page: "founder-message" },
                  { name: "Principal's Message", page: "principal-message" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors text-left w-full ${activePage === item.page ? 'text-[#990000] bg-[#fbf8f5] font-bold' : 'text-slate-700 hover:text-[#990000] hover:bg-[#fbf8f5]'}`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="relative group cursor-pointer py-2">
            <div className="flex items-center gap-1 text-sm font-semibold text-slate-800 group-hover:text-[#990000] transition-colors">
              <span>Academics</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </div>

            {/* Dropdown Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-3 px-2 flex flex-col gap-1">
                {[
                  { name: "Academic journey", page: "academics" },
                  { name: "Early Years (Nursery–II)", page: "early-years" },
                  { name: "Primary (III–V)", page: "primary" },
                  { name: "Middle School (VI–VIII)", page: "middle" },
                  { name: "Secondary & Senior Secondary (IX–XII)", page: "secondary" },
                  { name: "Curriculum", page: "curriculum" },
                  { name: "Academic calendar", page: "academic-calendar" }
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href="#academics"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#990000] hover:bg-[#fbf8f5] transition-colors text-left"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="relative group cursor-pointer py-2">
            <div className="flex items-center gap-1 text-sm font-semibold text-slate-800 group-hover:text-[#990000] transition-colors">
              <span>Campus Life</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </div>

            {/* Dropdown Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-3 px-2 flex flex-col gap-1">
                {[
                  { name: "Infrastructure", page: "infrastructure" },
                  { name: "Gallery", page: "gallery" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onNavigate(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#990000] hover:bg-[#fbf8f5] transition-colors text-left w-full"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="relative group cursor-pointer py-2">
            <div className="flex items-center gap-1 text-sm font-semibold text-slate-800 group-hover:text-[#990000] transition-colors">
              <span>Admissions</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </div>

            {/* Dropdown Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-3 px-2 flex flex-col gap-1">
                {[
                  { name: "Information", page: "admission-info" },
                  { name: "Book a campus visit and enquiry", page: "campus-tour" },
                  { name: "Fee structure", page: "fee-structure" },
                  { name: "FAQ", page: "faq" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (item.page === 'fee-structure') {
                        onNavigate('fee-structure');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (item.page === 'admission-info') {
                        onNavigate('admission-info');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (item.page === 'campus-tour') {
                        onNavigate('campus-tour');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (item.page === 'faq') {
                        onNavigate('faq');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        onNavigate('admission-info');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#990000] hover:bg-[#fbf8f5] transition-colors text-left w-full"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={() => { onNavigate('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className={`text-sm font-semibold transition-colors relative py-1 ${activePage === 'contact' ? 'text-[#990000] font-bold' : 'text-slate-800 hover:text-[#990000]'}`}
          >
            Contact
            {activePage === 'contact' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#990000] rounded-full"></span>}
          </button>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <button
            onClick={onOpenAdmissions}
            className="flex items-center gap-2 bg-[#990000] hover:bg-[#800000] text-white text-sm font-bold px-6 py-3 rounded-full shadow-md shadow-[#990000]/25 transition-all duration-300 group"
          >
            <span>Apply for Admission</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0 lg:hidden">
          <button
            onClick={onOpenAdmissions}
            className="flex items-center gap-1 bg-[#990000] text-white text-[11px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap shadow-sm"
          >
            <span>Apply</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 rounded-lg text-slate-800 hover:bg-slate-200/50 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#fbf8f5] flex flex-col overflow-y-auto">
          {/* Mobile Overlay Top Bar */}
          <div className="px-4 sm:px-6 py-5 flex items-center justify-between border-b border-slate-200/60 bg-[#fbf8f5]">
            <Logo onClick={() => { onNavigate('home'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
            <div className="flex items-center gap-3">
              <button
                onClick={() => { onOpenAdmissions(); setMobileMenuOpen(false); }}
                className="flex items-center gap-1 bg-[#990000] text-white text-xs font-bold px-4 py-2.5 rounded-full"
              >
                <span>Apply</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-slate-800 hover:bg-slate-200/50 transition-colors"
                aria-label="Close Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Mobile Overlay Links Content */}
          <div className="flex-1 py-8 px-6 flex flex-col gap-5 pb-24">
            <button onClick={() => { onNavigate('home'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`text-lg font-bold text-left ${activePage === 'home' ? 'text-[#990000]' : 'text-slate-800'}`}>Home</button>
            {/* About Us Accordion in Mobile */}
            <div>
              <div className="flex items-center justify-between w-full">
                <button
                  onClick={() => {
                    onNavigate('about');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-lg font-semibold text-left py-1 ${['about', 'founder-message', 'principal-message'].includes(activePage) ? 'text-[#990000]' : 'text-slate-800'}`}
                >
                  About Us
                </button>
                <button
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className="p-2 text-slate-800"
                  aria-label="Toggle About Us Submenu"
                >
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileAboutOpen ? 'rotate-180 text-[#990000]' : ''}`} />
                </button>
              </div>

              {mobileAboutOpen && (
                <div className="flex flex-col gap-2.5 pl-4 pt-3 border-l-2 border-[#990000]/30 my-2">
                  {[
                    { name: "Founder's Message", page: "founder-message" },
                    { name: "Principal's Message", page: "principal-message" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onNavigate(item.page);
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`text-base font-medium text-left py-1.5 ${activePage === item.page ? 'text-[#990000] font-bold' : 'text-slate-600 hover:text-[#990000]'}`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Academics Accordion in Mobile */}
            <div>
              <button
                onClick={() => setMobileAcademicsOpen(!mobileAcademicsOpen)}
                className="flex items-center justify-between w-full text-lg font-semibold text-slate-800 text-left py-1"
              >
                <span>Academics</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAcademicsOpen ? 'rotate-180 text-[#990000]' : ''}`} />
              </button>

              {mobileAcademicsOpen && (
                <div className="flex flex-col gap-2.5 pl-4 pt-3 border-l-2 border-[#990000]/30 my-2">
                  {[
                    { name: "Academic journey", page: "academics" },
                    { name: "Early Years (Nursery–II)", page: "early-years" },
                    { name: "Primary (III–V)", page: "primary" },
                    { name: "Middle School (VI–VIII)", page: "middle" },
                    { name: "Secondary & Senior Secondary (IX–XII)", page: "secondary" },
                    { name: "Curriculum", page: "curriculum" },
                    { name: "Academic calendar", page: "academic-calendar" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onNavigate(item.page);
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-base font-medium text-slate-600 hover:text-[#990000] text-left py-1.5"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Campus Life Accordion in Mobile */}
            <div>
              <button
                onClick={() => setMobileCampusOpen(!mobileCampusOpen)}
                className="flex items-center justify-between w-full text-lg font-semibold text-slate-800 text-left py-1"
              >
                <span>Campus Life</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileCampusOpen ? 'rotate-180 text-[#990000]' : ''}`} />
              </button>

              {mobileCampusOpen && (
                <div className="flex flex-col gap-2.5 pl-4 pt-3 border-l-2 border-[#990000]/30 my-2">
                  {[
                    { name: "Infrastructure", page: "infrastructure" },
                    { name: "Gallery", page: "gallery" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onNavigate(item.page);
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-base font-medium text-slate-600 hover:text-[#990000] text-left py-1.5"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Admissions Accordion in Mobile */}
            <div>
              <button
                onClick={() => setMobileAdmissionsOpen(!mobileAdmissionsOpen)}
                className="flex items-center justify-between w-full text-lg font-semibold text-slate-800 text-left py-1"
              >
                <span>Admissions</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAdmissionsOpen ? 'rotate-180 text-[#990000]' : ''}`} />
              </button>

              {mobileAdmissionsOpen && (
                <div className="flex flex-col gap-2.5 pl-4 pt-3 border-l-2 border-[#990000]/30 my-2">
                  {[
                    { name: "Information", page: "admission-info" },
                    { name: "Book a campus visit and enquiry", page: "campus-tour" },
                    { name: "Fee structure", page: "fee-structure" },
                    { name: "FAQ", page: "faq" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (item.page === 'fee-structure') {
                          onNavigate('fee-structure');
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        } else if (item.page === 'admission-info') {
                          onNavigate('admission-info');
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        } else if (item.page === 'campus-tour') {
                          onNavigate('campus-tour');
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        } else if (item.page === 'faq') {
                          onNavigate('faq');
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        } else {
                          onNavigate('admission-info');
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="text-base font-medium text-slate-600 hover:text-[#990000] text-left py-1.5"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`text-lg font-bold text-left ${activePage === 'contact' ? 'text-[#990000]' : 'text-slate-800'}`}
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
