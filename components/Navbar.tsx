"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const links = ["Home", "Services", "About me", "Skills", "Portfolio", "Contact me"];
  return (
    <>
      <style>{`
        .nav-links-desktop {
          display: flex;
          align-items: center;
          gap: 36px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-hire-desktop { display: block; }
        .nav-hamburger { display: none; }

        /* Mobile drawer */
        .nav-mobile-menu {
          display: none;
          flex-direction: column;
          padding: 16px 24px 24px;
          gap: 4px;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .nav-mobile-menu.open { display: flex; }

        @media (max-width: 768px) {
          .nav-links-desktop { display: none; }
          .nav-hire-desktop { display: none; }
          .nav-hamburger { display: flex; }
        }
      `}</style>

      <nav style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        backgroundColor: scrolled || menuOpen ? "rgba(17,17,17,0.97)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        transition: "background-color 0.3s ease",
      }}>
        {/* Main bar */}
        <div style={{
          width: "100%",
          padding: "0 40px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}>
          {/* Logo */}
          <a href="#" style={{
  display: "flex", 
  alignItems: "center", 
  textDecoration: "none", 
  flexShrink: 0
}}>
  <img 
    src="/logo.png" 
    alt="Logo" 
    style={{
      height: "42px", // Matches your previous fontSize for proportional sizing
      letterSpacing: "3px",
      textTransform: "uppercase"
    }} 
  />
</a>

          {/* Desktop nav links */}
          <ul className="nav-links-desktop">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setActiveLink(link)}
                  style={{
                    color: activeLink === link ? "#FD6F00" : "#cccccc",
                    textDecoration: "none", fontSize: "15px", fontWeight: 400,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FD6F00")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = activeLink === link ? "#FD6F00" : "#cccccc")}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Hire Me */}
          <a className="nav-hire-desktop" href="#contact-me"
            style={{
              backgroundColor: "#FD6F00", color: "#ffffff", fontWeight: 700,
              fontSize: "14px", padding: "10px 24px", borderRadius: "4px",
              textDecoration: "none", transition: "background-color 0.2s", flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e56300")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FD6F00")}
          >
            Hire Me
          </a>

          {/* Hamburger button */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "#ffffff", padding: "6px",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "5px",
            }}
          >
            <span style={{
              display: "block", width: "24px", height: "2px",
              backgroundColor: menuOpen ? "#FD6F00" : "#fff",
              transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
              transition: "transform 0.25s, background-color 0.2s",
            }} />
            <span style={{
              display: "block", width: "24px", height: "2px",
              backgroundColor: "#fff",
              opacity: menuOpen ? 0 : 1,
              transition: "opacity 0.2s",
            }} />
            <span style={{
              display: "block", width: "24px", height: "2px",
              backgroundColor: menuOpen ? "#FD6F00" : "#fff",
              transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
              transition: "transform 0.25s, background-color 0.2s",
            }} />
          </button>
        </div>

        {/* Mobile dropdown menu */}
        <div className={`nav-mobile-menu${menuOpen ? " open" : ""}`}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              onClick={() => { setActiveLink(link); setMenuOpen(false); }}
              style={{
                color: activeLink === link ? "#FD6F00" : "#cccccc",
                textDecoration: "none", fontSize: "16px", fontWeight: 500,
                padding: "12px 8px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FD6F00")}
              onMouseLeave={(e) => (e.currentTarget.style.color = activeLink === link ? "#FD6F00" : "#cccccc")}
            >
              {link}
            </a>
          ))}
          {/* Hire Me in mobile menu */}
          <a
            href="#contact-me"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: "12px", backgroundColor: "#FD6F00", color: "#ffffff",
              fontWeight: 700, fontSize: "15px", padding: "13px 24px",
              borderRadius: "4px", textDecoration: "none", textAlign: "center",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e56300")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FD6F00")}
          >
            Hire Me
          </a>
        </div>
      </nav>
    </>
  );
}