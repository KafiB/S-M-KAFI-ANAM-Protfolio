"use client";

import { useState, Suspense, lazy } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";

const ContactCharacter = lazy(() => import("./ContactCharacter"));

const services = [
  "AI / ML Engineering",
  "Frontend Development",
  "Backend Development",
  "DevOps & Cloud",
  "Mobile Application",
  "Database Design",
  "Full Stack Project",
  "Other",
];

const timelines = [
  "ASAP",
  "Within 1 week",
  "1 – 2 weeks",
  "1 month",
  "1 – 3 months",
  "3+ months",
  "Just exploring",
];

type FormState = {
  name: string; email: string; phone: string;
  service: string; timeline: string; message: string;
};

const empty: FormState = { name: "", email: "", phone: "", service: "", timeline: "", message: "" };

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm(empty);
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputStyle = (name: string): React.CSSProperties => ({
    width: "100%", backgroundColor: "#1e1e1e",
    border: `1px solid ${focused === name ? "#FD6F00" : "rgba(255,255,255,0.08)"}`,
    borderRadius: "10px", padding: "14px 16px",
    color: "#ffffff", fontSize: "14px", outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxShadow: focused === name ? "0 0 0 3px rgba(253,111,0,0.08)" : "none",
    boxSizing: "border-box", fontFamily: "inherit",
  });

  const labelStyle: React.CSSProperties = {
    color: "#cccccc", fontSize: "13.5px", fontWeight: 500,
    marginBottom: "8px", display: "block",
  };

  return (
    <>
      <style>{`
        .contact-wrapper {
          display: flex; align-items: stretch;
          gap: 0; max-width: 1200px; margin: 0 auto;
          min-height: 600px;
        }
        .contact-left {
          flex: 0 0 44%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding-right: 50px;
          position: relative;
          overflow: hidden;
        }
        .contact-left-glow {
          position: absolute;
          bottom: 0; left: 50%;
          transform: translateX(-50%);
          width: 340px; height: 200px;
          background: radial-gradient(ellipse, rgba(253,111,0,0.18) 0%, transparent 70%);
          pointer-events: none;
          filter: blur(20px);
        }
        .contact-left-label {
          position: relative;
          z-index: 2;
          text-align: center;
          padding-bottom: 16px;
        }
        .contact-divider {
          width: 1px;
          background: rgba(255,255,255,0.06);
          align-self: stretch; flex-shrink: 0;
        }
        .contact-right {
          flex: 1; padding-left: 50px;
          display: flex; flex-direction: column;
          justify-content: center;
        }
        .contact-grid-2 {
          display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
        }
        .input-placeholder::placeholder { color: #555; }
        .contact-canvas-wrap {
          width: 100%;
          flex: 1;
          min-height: 380px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1000px) {
          .contact-wrapper { flex-direction: column; gap: 40px; }
          .contact-left { flex: none; padding-right: 0; min-height: 380px; }
          .contact-divider { display: none; }
          .contact-right { padding-left: 0; }
          .contact-section-inner { padding: 70px 28px !important; }
        }
        @media (max-width: 560px) {
          .contact-grid-2 { grid-template-columns: 1fr; }
          .contact-section-inner { padding: 60px 20px !important; }
          .contact-canvas-wrap { min-height: 300px; }
        }
        select option { background: #1e1e1e; color: #fff; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <section id="contact-me" style={{ backgroundColor: "#111111", position: "relative", overflow: "hidden" }}>

        {/* BG glow */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(253,111,0,0.04) 0%, transparent 70%)",
        }} />

        {/* Envelope deco — bottom right */}
        <div style={{ position: "absolute", bottom: "40px", right: "60px", opacity: 0.15, pointerEvents: "none" }}>
          <svg width="60" height="48" viewBox="0 0 60 48" fill="none">
            <rect x="1" y="1" width="58" height="46" rx="6" stroke="#FD6F00" strokeWidth="2"/>
            <polyline points="1,1 30,28 59,1" stroke="#FD6F00" strokeWidth="2" fill="none"/>
          </svg>
        </div>

        <div className="contact-section-inner" style={{ padding: "100px 80px" }}>

          {/* ── Header ── */}
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: "#FD6F00", fontSize: "13px", fontWeight: 600, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px" }}>
              Get In Touch
            </p>
            <h2 style={{ color: "#ffffff", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, margin: "0 0 12px", lineHeight: 1.1 }}>
              Got a project in{" "}
              <span style={{
                background: "linear-gradient(90deg, #984300 0%, #FD6F00 46%, #CA5900 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>mind?</span>
            </h2>
            <div style={{ width: "60px", height: "3px", background: "linear-gradient(90deg, #FD6F00, #CA5900)", borderRadius: "2px", margin: "0 auto" }} />
          </div>

          {/* ── Two column ── */}
          <div className="contact-wrapper">

            {/* LEFT — 3D character */}
            <div className="contact-left">
              {/* Orange floor glow */}
              <div className="contact-left-glow" />

              {/* 3D canvas */}
              <div className="contact-canvas-wrap">
                <Suspense fallback={
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "3px solid rgba(253,111,0,0.2)", borderTopColor: "#FD6F00", animation: "spin 1s linear infinite" }} />
                  </div>
                }>
                  <ContactCharacter />
                </Suspense>
              </div>

              {/* Label below character */}
              <div className="contact-left-label">
                <p style={{ color: "#888", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>
                  Have an idea? Let&apos;s build something<br />amazing together.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="contact-divider" />

            {/* RIGHT — form */}
            <div className="contact-right">

              {/* Name + Email */}
              <div className="contact-grid-2" style={{ marginBottom: "16px" }}>
                <div>
                  <label style={labelStyle}>Your name <span style={{ color: "#FD6F00" }}>*</span></label>
                  <input className="input-placeholder" type="text" name="name" placeholder="Name"
                    value={form.name} onChange={handleChange}
                    onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                    style={inputStyle("name")} />
                </div>
                <div>
                  <label style={labelStyle}>Your email <span style={{ color: "#FD6F00" }}>*</span></label>
                  <input className="input-placeholder" type="email" name="email" placeholder="Email"
                    value={form.email} onChange={handleChange}
                    onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                    style={inputStyle("email")} />
                </div>
              </div>

              {/* Phone + Service */}
              <div className="contact-grid-2" style={{ marginBottom: "16px" }}>
                <div>
                  <label style={labelStyle}>Phone number</label>
                  <input className="input-placeholder" type="tel" name="phone" placeholder="+880 1XXX-XXXXXX"
                    value={form.phone} onChange={handleChange}
                    onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                    style={inputStyle("phone")} />
                </div>
                <div>
                  <label style={labelStyle}>Interest of service</label>
                  <select name="service" value={form.service} onChange={handleChange}
                    onFocus={() => setFocused("service")} onBlur={() => setFocused(null)}
                    style={{ ...inputStyle("service"), cursor: "pointer", appearance: "none",
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23666' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center",
                      paddingRight: "36px", color: form.service ? "#ffffff" : "#555",
                    }}>
                    <option value="" disabled>Select service</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Timeline */}
              <div style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>Project timeline</label>
                <select name="timeline" value={form.timeline} onChange={handleChange}
                  onFocus={() => setFocused("timeline")} onBlur={() => setFocused(null)}
                  style={{ ...inputStyle("timeline"), cursor: "pointer", appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23666' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center",
                    paddingRight: "36px", color: form.timeline ? "#ffffff" : "#555",
                  }}>
                  <option value="" disabled>Select timeline</option>
                  {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Message */}
              <div style={{ marginBottom: "24px" }}>
                <label style={labelStyle}>Your message <span style={{ color: "#FD6F00" }}>*</span></label>
                <textarea className="input-placeholder" name="message" placeholder="Message"
                  rows={5} value={form.message} onChange={handleChange}
                  onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                  style={{ ...inputStyle("message"), resize: "vertical", minHeight: "120px" }} />
              </div>

              {/* Submit */}
              {status === "success" ? (
                <div style={{ display: "flex", alignItems: "center", gap: "12px", backgroundColor: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "10px", padding: "16px 20px" }}>
                  <CheckCircle size={22} color="#22c55e" />
                  <div>
                    <p style={{ color: "#22c55e", fontWeight: 700, margin: 0, fontSize: "15px" }}>Message sent!</p>
                    <p style={{ color: "#888", margin: 0, fontSize: "13px" }}>I&apos;ll get back to you within 24 hours.</p>
                  </div>
                </div>
              ) : status === "error" ? (
                <div style={{ display: "flex", alignItems: "center", gap: "12px", backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "10px", padding: "16px 20px" }}>
                  <p style={{ color: "#ef4444", fontWeight: 600, margin: 0, fontSize: "14px" }}>Something went wrong. Please try again.</p>
                </div>
              ) : (
                <button onClick={handleSubmit}
                  disabled={status === "sending" || !form.name || !form.email || !form.message}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "10px",
                    backgroundColor: (!form.name || !form.email || !form.message) ? "#333" : "#FD6F00",
                    color: (!form.name || !form.email || !form.message) ? "#666" : "#ffffff",
                    fontWeight: 700, fontSize: "15px", padding: "14px 32px",
                    borderRadius: "8px", border: "none",
                    cursor: (!form.name || !form.email || !form.message) ? "not-allowed" : "pointer",
                    fontFamily: "inherit", transition: "background-color 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => { if (form.name && form.email && form.message) e.currentTarget.style.backgroundColor = "#e56300"; }}
                  onMouseLeave={(e) => { if (form.name && form.email && form.message) e.currentTarget.style.backgroundColor = "#FD6F00"; }}
                >
                  {status === "sending"
                    ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Sending...</>
                    : <><Send size={16} /> Send Message</>}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}