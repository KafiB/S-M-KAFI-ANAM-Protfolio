"use client";

import Image from "next/image";

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        width: "42px",
        height: "42px",
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#aaa",
        textDecoration: "none",
        flexShrink: 0,
        transition: "color 0.2s, border-color 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#FD6F00";
        e.currentTarget.style.borderColor = "rgba(253,111,0,0.6)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#aaa";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
      }}
    >
      {children}
    </a>
  );
}

const navLinks = ["Home", "Services", "About me", "Portfolio", "Contact me"];

export default function FooterSection() {
  return (
    <>
      <style>{`
        .footer-wrapper {
          width: 100%;
          padding: 60px 120px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
        }
        .footer-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 36px;
        }
        .footer-contact {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 32px;
        }
        .footer-divider {
          width: 100%;
          max-width: 900px;
          height: 1px;
          background-color: rgba(255,255,255,0.08);
        }
        @media (max-width: 768px) {
          .footer-wrapper {
            padding: 48px 24px 32px;
            gap: 24px;
          }
          .footer-nav {
            gap: 20px 28px;
          }
          .footer-contact {
            flex-direction: column;
            gap: 16px;
          }
        }
      `}</style>

      <footer style={{ backgroundColor: "#111111", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="footer-wrapper">
          {/* Logo */}
          <a href="#home" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
            <Image src="/logo.png" alt="SM Kafi Anam" width={120} height={42} style={{ height: "42px", width: "auto" }} />
          </a>

          {/* Navigation */}
          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                style={{
                  color: "#cccccc",
                  textDecoration: "none",
                  fontSize: "15px",
                  fontWeight: 400,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FD6F00")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#cccccc")}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Social Icons — same as HeroSection */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <SocialIcon href="https://github.com/KafiB" label="GitHub">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://linkedin.com/in/sm-kafi-anam" label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </SocialIcon>
            <SocialIcon href="mailto:smkafianam@gmail.com" label="Email">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="tel:+8801708661560" label="Phone">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.17a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z" />
              </svg>
            </SocialIcon>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <a
              href="mailto:smkafianam@gmail.com"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#cccccc",
                textDecoration: "none",
                fontSize: "14px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FD6F00")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#cccccc")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" />
              </svg>
              smkafianam@gmail.com
            </a>
            <a
              href="tel:+8801708661560"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#cccccc",
                textDecoration: "none",
                fontSize: "14px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FD6F00")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#cccccc")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.17a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z" />
              </svg>
              +880 1708-661560
            </a>
          </div>

          {/* Divider & Credit */}
          <div className="footer-divider" />
          <p style={{ color: "#666", fontSize: "13px", textAlign: "center", margin: 0 }}>
            Designed &amp; Built by{" "}
            <span style={{ color: "#888" }}>SM Kafi Anam</span>
            {" · "}
            Full Stack AI Engineer
          </p>
        </div>
      </footer>
    </>
  );
}
