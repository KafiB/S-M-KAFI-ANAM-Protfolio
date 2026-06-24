"use client";

import {
  BrainCircuit,
  Monitor,
  Server,
  Cloud,
  Smartphone,
  Database,
  Play,
  X,
} from "lucide-react";

const services = [
  {
    icon: BrainCircuit,
    title: "AI / ML Engineering",
    description:
      "Building intelligent systems, training models, and deploying ML pipelines that turn raw data into real-world impact.",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.15)",
    border: "rgba(168,85,247,0.3)",
  },
  {
    icon: Monitor,
    title: "Frontend Development",
    description:
      "Crafting pixel-perfect, performant UIs with React, Next.js, and modern CSS that feel great on every device.",
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.15)",
    border: "rgba(59,130,246,0.3)",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Designing scalable REST & GraphQL APIs, microservices, and server-side logic with Node.js, Express, and Django.",
    color: "#FD6F00",
    glow: "rgba(253,111,0,0.15)",
    border: "rgba(253,111,0,0.3)",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud (Learning)",
    description:
      "Automating CI/CD pipelines, containerising with Docker, and deploying to AWS, GCP, and Vercel with confidence.",
    color: "#22c55e",
    glow: "rgba(34,197,94,0.15)",
    border: "rgba(34,197,94,0.3)",
  },
  {
    icon: Smartphone,
    title: "Mobile Application",
    description:
      "Delivering smooth cross-platform mobile experiences using React Native and Flutter for both iOS and Android.",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.15)",
    border: "rgba(236,72,153,0.3)",
  },
  {
    icon: Database,
    title: "Database Design",
    description:
      "Architecting efficient relational and NoSQL schemas with MySQL, PostgreSQL, and MongoDB for maximum reliability.",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.15)",
    border: "rgba(245,158,11,0.3)",
  },
];

export default function ServicesSection() {
  return (
    <>
      <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }
        .service-card {
          background: #161616;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          padding: 48px 36px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          cursor: default;
        }
        .service-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 20px;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        .service-card:hover {
          transform: translateY(-6px);
        }
        .service-card:hover::before {
          opacity: 1;
        }
        .service-icon-wrap {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }
        .service-card:hover .service-icon-wrap {
          transform: scale(1.1) rotate(-5deg);
        }
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr; }
          .services-section { padding: 70px 24px !important; }
        }
      `}</style>

      <section
        id="services"
        className="services-section"
        style={{
          backgroundColor: "#111111",
          padding: "90px 60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decoration */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          /* Wide and tall center glow */
          background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(253,111,0,0.07) 0%, transparent 70%)",
        }} />

        {/* ── Header ── */}
        <div style={{
          display: "flex", alignItems: "flex-start",
          justifyContent: "space-between",
          maxWidth: "1600px", margin: "0 auto 60px",
          gap: "16px",
        }}>
          
           

          <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
  <h2 style={{
    color: "#ffffff",
    fontSize: "clamp(28px, 4vw, 46px)",
    fontWeight: 900,
    lineHeight: 1.1,
    margin: 0,
    textAlign: "center",
    width: "100%" // Ensures the header takes up full space
  }}>
    The Service{" "}
    <span style={{
      display: "inline-block", // Helps gradient text behave properly
      background: "linear-gradient(90deg, #984300 0%, #FD6F00 46%, #CA5900 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}>
      I Will Provide For You
    </span>
  </h2>
</div>
          

          
        </div>

        {/* ── Grid ── */}
        <div className="services-grid" style={{ maxWidth: "1400px", margin: "0 auto"}}>
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card"
                style={{
                  "--card-border": service.border,
                  "--card-glow": service.glow,
                } as React.CSSProperties}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = service.border;
                  el.style.boxShadow = `0 20px 60px ${service.glow}, 0 0 0 1px ${service.border}`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Subtle top-left glow blob */}
                <div style={{
                  position: "absolute", top: "-30px", left: "-30px",
                  width: "120px", height: "120px", borderRadius: "50%",
                  backgroundColor: service.glow,
                  filter: "blur(40px)", pointerEvents: "none",
                }} />

                {/* Icon */}
                <div
                  className="service-icon-wrap"
                  style={{ backgroundColor: service.glow, border: `1px solid ${service.border}` }}
                >
                  <Icon size={26} color={service.color} strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 style={{
                  color: "#ffffff", fontSize: "18px", fontWeight: 700,
                  margin: 0, lineHeight: 1.3,
                }}>
                  {service.title}
                </h3>

                {/* Description */}
                <p style={{
                  color: "#888", fontSize: "14px", lineHeight: 1.7,
                  margin: 0,
                }}>
                  {service.description}
                </p>

                {/* Bottom accent line */}
                <div style={{
                  position: "absolute", bottom: 0, left: "28px", right: "28px",
                  height: "2px", borderRadius: "2px 2px 0 0",
                  background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                  opacity: 0, transition: "opacity 0.3s ease",
                }}
                  ref={(el) => {
                    if (!el) return;
                    const card = el.closest(".service-card") as HTMLElement;
                    if (!card) return;
                    const show = () => (el.style.opacity = "1");
                    const hide = () => (el.style.opacity = "0");
                    card.addEventListener("mouseenter", show);
                    card.addEventListener("mouseleave", hide);
                  }}
                />
              </div>
            );
          })}
        </div>

       

      </section>
    </>
  );
}