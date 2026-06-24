"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function useCounter(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function HireMeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const contacts = [
    { label: "Email", value: "smkafianam@gmail.com", href: "mailto:smkafianam@gmail.com",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> },
    { label: "Phone", value: "+880 1708-661560", href: "tel:+8801708661560",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.29 6.29l1.32-1.32a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> },
    { label: "LinkedIn", value: "SM Kafi Anam", href: "https://linkedin.com/in/sm-kafi-anam",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
    { label: "GitHub", value: "KafiB", href: "https://github.com/KafiB",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg> },
  ];

  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:100,backgroundColor:"rgba(0,0,0,0.75)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position:"relative",backgroundColor:"#1a1a1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"16px",padding:"36px",width:"100%",maxWidth:"420px",boxShadow:"0 25px 60px rgba(0,0,0,0.6)" }}>
        <button onClick={onClose} style={{ position:"absolute",top:"16px",right:"16px",background:"none",border:"none",cursor:"pointer",color:"#888",padding:"4px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <h2 style={{ color:"#fff",fontSize:"22px",fontWeight:900,marginBottom:"6px" }}>Let&apos;s <span style={{color:"#FD6F00"}}>Work Together</span></h2>
        <p style={{ color:"#888",fontSize:"13px",marginBottom:"24px" }}>Reach out through any channel below.</p>
        <div style={{ display:"flex",flexDirection:"column",gap:"12px" }}>
          {contacts.map(({ label, value, href, icon }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              style={{ display:"flex",alignItems:"center",gap:"16px",padding:"14px 16px",backgroundColor:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"12px",textDecoration:"none" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor="rgba(255,255,255,0.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor="rgba(255,255,255,0.04)")}>
              <span style={{ width:"40px",height:"40px",borderRadius:"50%",backgroundColor:"rgba(253,111,0,0.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"#FD6F00",flexShrink:0 }}>{icon}</span>
              <div>
                <p style={{ color:"#666",fontSize:"11px",textTransform:"uppercase",letterSpacing:"1px",marginBottom:"2px" }}>{label}</p>
                <p style={{ color:"#fff",fontSize:"14px",fontWeight:600 }}>{value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      style={{ width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",color:"#aaa",textDecoration:"none",flexShrink:0,transition:"color 0.2s, border-color 0.2s" }}
      onMouseEnter={(e) => { e.currentTarget.style.color="#FD6F00"; e.currentTarget.style.borderColor="rgba(253,111,0,0.6)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.color="#aaa"; e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"; }}>
      {children}
    </a>
  );
}

export default function HeroSection() {
  const [showModal, setShowModal] = useState(false);
  const [counterStarted, setCounterStarted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setCounterStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const projectCount = useCounter(20, 1600, counterStarted);
  const expCount = useCounter(5, 1400, counterStarted);

  return (
    <>
      {showModal && <HireMeModal onClose={() => setShowModal(false)} />}

      <style>{`
        .hero-title {
          background: linear-gradient(90deg, #984300 0%, #FD6F00 46%, #CA5900 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.5px;
          white-space: nowrap;
        }
        @media (max-width: 1100px) {
          .hero-title { white-space: normal; }
        }
        .hero-wrapper {
          width: 100%;
          padding: 100px 120px 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0px;
        }
        .hero-left {
          width: 42%;
          flex-shrink: 0;
        }
        .hero-right {
          width: 56%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-image-circle {
          position: relative;
          width: min(720px, 46vw);
          height: min(720px, 46vw);
          border-radius: 50%;
          background-color: #1a1a1a;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0,0,0,0.6);
        }
        .hero-title-size {
          font-size: clamp(32px, 4vw, 58px);
        }
        /* Tablet */
        @media (max-width: 1024px) {
          .hero-wrapper {
            padding: 100px 40px 60px;
            gap: 30px;
          }
          .hero-left { width: 50%; }
          .hero-right { width: 50%; }
          .hero-image-circle {
            width: min(420px, 44vw);
            height: min(420px, 44vw);
          }
        }
        /* Mobile */
        @media (max-width: 767px) {
          .hero-wrapper {
            flex-direction: column;
            padding: 90px 24px 50px;
            align-items: center;
            text-align: center;
            gap: 40px;
          }
          .hero-left {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-right {
            width: 100%;
            justify-content: center;
          }
          .hero-image-circle {
            width: min(300px, 80vw);
            height: min(300px, 80vw);
          }
          .hero-title {
            white-space: normal;
          }
          .hero-title-size {
            font-size: clamp(36px, 10vw, 52px);
          }
        }
      `}</style>

      <section id="home" style={{ minHeight:"100vh",backgroundColor:"#111111",display:"flex",alignItems:"center",position:"relative",overflow:"hidden" }}>

        {/* Left-aligned gradient — only behind text area */}
        <div style={{
          position:"absolute",
          top:0, left:0, bottom:0,
          width:"45%",
          pointerEvents:"none",
          background:"radial-gradient(ellipse 80% 60% at 10% 55%, rgba(253,111,0,0.08) 0%, transparent 75%)",
        }} />

        <div className="hero-wrapper">

          {/* ── LEFT ──────────────────────────────────────── */}
          <div className="hero-left">

            <p style={{ color:"#888",fontSize:"16px",fontWeight:300,marginBottom:"6px",letterSpacing:"0.5px" }}>
              Hi I am
            </p>
            <h1 style={{ color:"#ffffff",fontSize:"clamp(18px, 2vw, 26px)",fontWeight:700,marginBottom:"14px" }}>
              SM Kafi Anam
            </h1>

            {/* Gradient title — one line */}
            <h2 className="hero-title hero-title-size" style={{ marginBottom:"14px" }}>
              Full Stack AI Engineer
            </h2>

            <p style={{ color:"#bbbbbb",fontSize:"clamp(13px, 1.3vw, 16px)",fontWeight:400,marginBottom:"28px" }}>
              MERN Stack &amp; ML Engineer
            </p>

            {/* Social Icons */}
            <div style={{ display:"flex",alignItems:"center",gap:"12px",marginBottom:"28px",flexWrap:"wrap" }}>
              <SocialIcon href="https://github.com/KafiB" label="GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </SocialIcon>
              <SocialIcon href="https://linkedin.com/in/sm-kafi-anam" label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </SocialIcon>
              <SocialIcon href="mailto:smkafianam@gmail.com" label="Email">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"/>
  </svg>
</SocialIcon>
<SocialIcon href="tel:+8801708661560" label="Phone">
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.17a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z" />
  </svg>
</SocialIcon>
            </div>

            {/* CTA Buttons */}
            <div style={{ display:"flex",alignItems:"center",gap:"16px",marginBottom:"36px",flexWrap:"wrap" }}>
              <button onClick={() => setShowModal(true)}
                style={{ backgroundColor:"#FD6F00",color:"#ffffff",fontWeight:700,fontSize:"14px",padding:"12px 30px",borderRadius:"4px",border:"none",cursor:"pointer",fontFamily:"inherit",transition:"background-color 0.2s",flexShrink:0 }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor="#e56300")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor="#FD6F00")}>
                Hire Me
              </button>
              <a href="https://drive.google.com/file/d/1l8IjYxF-3MlgywFpsG4VGVSaHzax6EZW/view?usp=drive_link"
                target="_blank" rel="noopener noreferrer"
                style={{ backgroundColor:"transparent",color:"#ffffff",fontWeight:700,fontSize:"14px",padding:"11px 30px",borderRadius:"4px",border:"1px solid rgba(255,255,255,0.35)",textDecoration:"none",flexShrink:0,transition:"border-color 0.2s, color 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor="#FD6F00"; e.currentTarget.style.color="#FD6F00"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor="rgba(255,255,255,0.35)"; e.currentTarget.style.color="#ffffff"; }}>
                Download CV
              </a>
            </div>

            {/* Stats */}
            <div ref={statsRef} style={{ display:"flex",alignItems:"stretch",backgroundColor:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"8px",overflow:"hidden",width:"fit-content" }}>
              <div style={{ padding:"18px 32px" }}>
                <p style={{ color:"#FD6F00",fontSize:"clamp(22px, 2.5vw, 30px)",fontWeight:900,lineHeight:1 }}>{projectCount}+</p>
                <p style={{ color:"#888",fontSize:"13px",marginTop:"5px" }}>Project done</p>
              </div>
              <div style={{ width:"1px",backgroundColor:"rgba(255,255,255,0.08)",alignSelf:"stretch" }} />
              <div style={{ padding:"18px 32px" }}>
                <p style={{ color:"#FD6F00",fontSize:"clamp(22px, 2.5vw, 30px)",fontWeight:900,lineHeight:1 }}>{expCount}+</p>
                <p style={{ color:"#888",fontSize:"13px",marginTop:"5px" }}>Experiences</p>
              </div>
            </div>

          </div>

          {/* ── RIGHT ─────────────────────────────────────── */}
          <div className="hero-right">
            <div className="hero-image-circle">
              <Image
                src="/me.png"
                alt="SM Kafi Anam"
                fill
                style={{ objectFit:"cover", objectPosition:"top center", filter:"grayscale(100%)" }}
                priority
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}