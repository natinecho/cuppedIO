"use client";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Calendar } from "lucide-react";
import Image from "next/image";
import LogoHeader from "@/public/images/logo.avif";
import Link from "next/link";

// 1. Define the sections corresponding to the nav links (must match the hrefs)
// Exclude the external link /blog if it doesn't have a scroll target
const SCROLL_SECTIONS = [
  "#ourwork",
  "#oursolution",
  "#casestudies",
  "#aboutus",
  "#faq",
];

export default function Header() {
  const [isactive, setIsActive] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // 2. Create a ref to store all section DOM elements
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const navLinks = [
    { name: "Our Work", href: "/#ourwork" },
    { name: "Our Solutions", href: "/#oursolution" },
    { name: "Case Studies", href: "/#casestudies" },
    { name: "About Us", href: "/#aboutus" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/#faq" },
  ];

  // =========================================================================
  // SCROLL SPY LOGIC
  // =========================================================================
  useEffect(() => {
    // Collect all section elements based on the SCROLL_SECTIONS array
    SCROLL_SECTIONS.forEach(id => {
      sectionRefs.current[id] = document.getElementById(id.substring(1));
    });

    const handleScroll = () => {
      // Define the offset (e.g., 50px) to determine when a section is 'active'
      // This is necessary because the fixed header covers the top of the section.
      const offset = 100; 
      let currentActiveLink = '';

      // Check sections from bottom to top
      for (let i = SCROLL_SECTIONS.length - 1; i >= 0; i--) {
        const id = SCROLL_SECTIONS[i];
        const section = sectionRefs.current[id];

        if (section && section.offsetTop <= window.scrollY + offset) {
          // Find the corresponding link name to set the state
          const link = navLinks.find(l => l.href === id);
          if (link) {
            currentActiveLink = link.name;
            break;
          }
        }
      }

      // If no section is active (e.g., at the very top of the page), 
      // you can choose a default or leave it empty. Let's default to "Our Work" 
      // if past the offset of the first element, otherwise empty.
      if (currentActiveLink) {
        setIsActive(currentActiveLink);
      } else if (window.scrollY === 0) {
        setIsActive('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call on mount to set initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // =========================================================================
  // COMPONENT RENDERING
  // =========================================================================
  return (
    <>
      <header className="w-full flex items-center justify-center fixed top-8 left-1/2 -translate-x-1/2 z-40">
        {/* DESKTOP NAVBAR */}
        <div className="w-full max-w-7xl bg-[#0000000e] backdrop-blur-xl text-black justify-between gap-2 items-center px-4 md:px-6 py-4 rounded-full shadow-lg hidden ds:flex">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src={LogoHeader} alt="cupped.io" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation Links - ADDED group class */}
          <nav className="flex items-center gap-6 text-[#09325E] font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                // *** 1. Added group class for relative positioning and hover
                className={`relative group transition-colors text-[16px] hover:text-[#005FC5] ${
                  isactive === link.name ? "text-[#005FC5]" : "" // *** Updated active color
                }`}
                onClick={() => {
                  setIsActive(link.name);
                  // Optional: Close menu if link is clicked from mobile
                  setIsMenuOpen(false); 
                }}
              >
                {link.name}
                {/* 2. Animated Underline (using pseudo-element) */}
                <span 
                  className={`absolute left-0 bottom-0 h-0.5 bg-[#005FC5] transition-all duration-300 ease-in-out 
                    ${isactive === link.name ? "w-full" : "w-0 group-hover:w-full"}`
                  }
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA & WhatsApp */}
          <div className="flex items-center gap-3">
            {/* ... (CTA and WhatsApp buttons remain unchanged) */}
            <Link
              href={"https://cal.com/briceroman/welcome-cupped"}
              target="_blank"
              className={
                "bg-[#09325E] text-center justify-center text-white font-bold flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
              }
            >
              <Calendar className="w-4 h-4" />
              Book a call
            </Link>

            <div className="relative flex items-center justify-center ds:h-10 lg:h-12">
              {/* Ripple layers */}
              <span className="absolute inline-flex h-[130%] w-[130%] rounded-full bg-[#0da72443] opacity-5 animate-ripple [animation-delay:0s]" />
              <span className="absolute inline-flex h-[110%] w-[110%] rounded-full bg-[#0da72443] opacity-5 animate-ripple [animation-delay:0.8s]" />
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#0da72443] opacity-5 animate-ripple [animation-delay:1.6s]" />

              {/* WhatsApp Button */}
              <Link
                href="https://wa.me/971586717986"
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#0DA724] text-white hover:bg-white hover:text-[#0DA724] shadow-lg transition-colors z-10"
                aria-label="Chat on WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-8 h-8"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* MOBILE NAVBAR (Remains mostly unchanged) */}
        <div className="w-full flex ds:hidden bg-[#0000000e] backdrop-blur-xl text-black justify-between items-center px-4 py-2 rounded-full shadow-lg border border-gray-200/50">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image src={LogoHeader} alt="cupped.io" className="h-12 w-auto" />
          </Link>

          {/* WhatsApp Button and Menu Icon */}
          <div className="flex items-center gap-2">
            {/* WhatsApp Button with Ripple Effect */}
            <div className="relative flex items-center justify-center w-12 h-12">
              <span className="absolute inline-flex h-[130%] w-[130%] rounded-full bg-[#0da72443] opacity-5 animate-ripple [animation-delay:0s]" />
              <span className="absolute inline-flex h-[110%] w-[110%] rounded-full bg-[#0da72443] opacity-5 animate-ripple [animation-delay:0.8s]" />
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#0da72443] opacity-5 animate-ripple [animation-delay:1.6s]" />

              {/* WhatsApp Icon */}
              <Link
                href="https://wa.me/971586717986"
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center justify-center h-12 w-12 rounded-full bg-[#0DA724] text-white hover:bg-white hover:text-[#0DA724] shadow-lg transition-colors z-10"
                aria-label="Chat on WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </Link>
            </div>

            {/* Hamburger/Close Menu Button */}
            <button
              aria-label="Toggle Menu"
              className="p-2 text-[#09325E] hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DROPDOWN (Remains mostly unchanged) */}
      <header
        className={`fixed top-0 left-1/2 -translate-x-1/2 w-[95%] py-3 rounded-4xl bg-white/95 backdrop-blur-2xl shadow-lg border border-gray-200/50 transition-transform duration-300 ease-in-out z-30 ds:hidden pt-20 ${
          isMenuOpen ? "translate-y-4" : "-translate-y-full"
        }`}
      >
        <nav className="flex flex-col items-start px-6 gap-1 text-[#09325E]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`w-full py-3 border-b text-[18px] border-gray-100 transition-colors duration-200 ${
                isactive === link.name
                  ? "text-[#1268C4] font-bold" // Optional: make mobile active link bolder
                  : "hover:text-[#1268C4]"
              }`}
              onClick={() => {
                setIsActive(link.name);
                setIsMenuOpen(false);
              }}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="px-6 mt-6">
          <Link
            className={
              "bg-[#09325E] text-center justify-center text-white font-bold  flex  items-center gap-2  rounded-full px-6 py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer"
            }
            onClick={() => {
              setIsMenuOpen(false);
            }}
             href={"https://cal.com/briceroman/welcome-cupped"}
          >
            <Calendar className="w-4 h-4" />
            Book a call
          </Link>
        </div>
      </header>
    </>
  );
}