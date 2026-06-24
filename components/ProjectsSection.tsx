"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Bahama Mama",
    description: "CBD & Lifestyle retail brand frontend with infinite sliders, Leaflet maps, and masonry grids.",
    image: "/project/bahamama.png",
    tags: ["Next.js", "Tailwind", "Leaflet"],
    github: "#",
    category: "Web",
  },
  {
    title: "Digilife ERP",
    description: "Full-featured ERP system with inventory requisitions, role & permission matrix, and TanStack Table.",
    image: "/project/digilife_erp.png",
    tags: ["Next.js", "TypeScript", "shadcn/ui"],
    github: "#",
    category: "Web",
  },
  {
    title: "Codexa",
    description: "A dual-pane collaborative environment featuring real-time video conferencing integrated with a side-by-side IDE for live code editing and participation management.",
    image: "/project/codexa.png",
    tags: ["React", "WebRTC", "Socket.io", "Real-time"],
    github: "#",
    category: "Web",
  },
  {
    title: "Bangla Speech Analysis",
    description: "Fine-tuned Whisper Small on BanSpeech dataset for Bangla ASR with sentimental analysis for call centers.",
    image: "/project/Bangla_speech_to_Banlish_text_for_sentimental_analysis.png",
    tags: ["Python", "Whisper", "ML"],
    github: "#",
    category: "ML",
  },
  {
    title: "AirGuard Bangladesh",
    description: "Multimodal air quality prediction combining satellite imagery with CNN, XGBoost, and LSTM forecasting.",
    image: "/project/AirGuard Bangladesh (XAI).png",
    tags: ["Python", "CNN", "XGBoost"],
    github: "#",
    category: "ML",
  },
  {
    title: "Transaction Hub",
    description: "Banking app with BDT currency support featuring transfer, deposit, and withdraw transaction routes.",
    image: "/project/transaction_hub.png",
    tags: ["Node.js", "Next.js", "Express"],
    github: "#",
    category: "Web",
  },
  {
    title: "Toll Management System",
    description: "Intelligent toll monitoring system with real-time vehicle tracking and automated billing.",
    image: "/project/toll_management_system.png",
    tags: ["React", "Node.js", "IoT"],
    github: "#",
    category: "Web",
  },
];

const INTERVAL = 3000;

function getVisibleCount(width: number) {
  if (width <= 640) return 1;
  if (width <= 1024) return 2;
  return 3;
}

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [visibleCount, setVisibleCount] = useState(3);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = projects.length;

  useEffect(() => {
    const update = () => setVisibleCount(getVisibleCount(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, total - visibleCount);

  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  const goTo = useCallback((idx: number, dir: "left" | "right") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 400);
  }, [animating]);

  const next = useCallback(() => {
    setCurrent((c) => {
      const nextIdx = c >= maxIndex ? 0 : c + 1;
      setDirection("right");
      setAnimating(true);
      setTimeout(() => setAnimating(false), 400);
      return nextIdx;
    });
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrent((c) => {
      const prevIdx = c <= 0 ? maxIndex : c - 1;
      setDirection("left");
      setAnimating(true);
      setTimeout(() => setAnimating(false), 400);
      return prevIdx;
    });
  }, [maxIndex]);

  useEffect(() => {
    timerRef.current = setInterval(next, INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, INTERVAL);
  };

  const visible = projects.slice(current, current + visibleCount);
  const dots = Array.from({ length: maxIndex + 1 });

  return (
    <>
      <style>{`
        .projects-section-inner {
          padding: clamp(60px, 8vw, 100px) clamp(16px, 5vw, 80px);
          max-width: 1700px;
          margin: 0 auto;
        }

        .projects-header {
          margin-bottom: clamp(36px, 5vw, 60px);
        }

        .projects-header-label {
          color: #fd6f00;
          font-size: clamp(11px, 1.5vw, 14px);
          font-weight: 600;
          letter-spacing: clamp(2px, 0.4vw, 3px);
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .projects-header-title {
          color: #ffffff;
          font-size: clamp(26px, 5vw, 52px);
          font-weight: 900;
          margin: 0;
          line-height: 1.1;
        }

        .projects-deco-rings {
          position: absolute;
          top: 40px;
          right: clamp(16px, 5vw, 60px);
          pointer-events: none;
        }

        .proj-slider {
          display: flex;
          gap: clamp(14px, 2vw, 24px);
          opacity: 1;
          transform: translateX(0);
          transition: opacity 0.4s ease, transform 0.4s ease;
          margin-bottom: clamp(32px, 4vw, 48px);
        }

        .proj-slider.exit-left  { opacity: 0; transform: translateX(-40px); }
        .proj-slider.exit-right { opacity: 0; transform: translateX(40px); }

        .proj-card {
          flex: 1;
          min-width: 0;
          background: #161616;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: clamp(14px, 2vw, 20px);
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .proj-card:hover {
          transform: translateY(-8px);
          border-color: rgba(253, 111, 0, 0.35);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(253, 111, 0, 0.15);
        }

        .proj-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #111;
        }

        .proj-img-wrap img {
          transition: transform 0.5s ease !important;
        }

        .proj-card:hover .proj-img-wrap img {
          transform: scale(1.05) !important;
        }

        .proj-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 40%, rgba(0, 0, 0, 0.85) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          padding: clamp(12px, 2vw, 16px);
        }

        .proj-card:hover .proj-overlay { opacity: 1; }

        .proj-card-body {
          padding: clamp(16px, 2.5vw, 22px);
          display: flex;
          flex-direction: column;
          gap: clamp(8px, 1.2vw, 10px);
          flex: 1;
        }

        .proj-category {
          font-size: clamp(10px, 1.2vw, 11px);
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #fd6f00;
        }

        .proj-title-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          text-decoration: none;
          color: #ffffff;
        }

        .proj-title {
          font-size: clamp(15px, 2vw, 18px);
          font-weight: 700;
          margin: 0;
          line-height: 1.3;
          transition: color 0.2s;
          word-break: break-word;
        }

        .proj-desc {
          color: #888;
          font-size: clamp(12px, 1.4vw, 13.5px);
          line-height: 1.65;
          margin: 0;
        }

        .proj-tag {
          font-size: clamp(10px, 1.2vw, 11px);
          font-weight: 600;
          color: #fff;
          background-color: rgba(253, 111, 0, 0.85);
          padding: 3px 10px;
          border-radius: 20px;
        }

        .proj-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(16px, 3vw, 24px);
          flex-wrap: wrap;
        }

        .proj-nav-btn {
          width: clamp(38px, 6vw, 42px);
          height: clamp(38px, 6vw, 42px);
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #888;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          flex-shrink: 0;
        }

        .proj-dots {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          justify-content: center;
        }

        @media (max-width: 640px) {
          .projects-deco-rings { display: none; }

          .proj-slider {
            flex-direction: column;
          }

          .proj-card {
            width: 100%;
          }

          /* Show tags always on touch — no hover */
          .proj-overlay {
            opacity: 1;
            background: linear-gradient(to bottom, transparent 55%, rgba(0, 0, 0, 0.75) 100%);
          }
        }

        @media (max-width: 480px) {
          .projects-section-inner {
            padding: 48px 16px;
          }
        }

        @media (max-width: 360px) {
          .projects-section-inner {
            padding: 40px 12px;
          }

          .proj-card-body {
            padding: 14px;
          }
        }

        @media (hover: none) {
          .proj-card:hover {
            transform: none;
            border-color: rgba(255, 255, 255, 0.06);
            box-shadow: none;
          }

          .proj-card:hover .proj-img-wrap img {
            transform: none !important;
          }
        }
      `}</style>

      <section
        id="portfolio"
        style={{ backgroundColor: "#111111", position: "relative", overflow: "hidden" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(253,111,0,0.04) 0%, transparent 70%)",
          }}
        />

        <div className="projects-deco-rings">
          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.12)",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.08)",
              position: "absolute",
              top: "14px",
              left: "14px",
            }}
          />
        </div>

        <div className="projects-section-inner">
          <div className="projects-header">
            <p className="projects-header-label">What I&apos;ve Built</p>
            <h2 className="projects-header-title">
              My{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #984300 0%, #FD6F00 46%, #CA5900 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Projects
              </span>
            </h2>
          </div>

          <div className={`proj-slider ${animating ? (direction === "right" ? "exit-left" : "exit-right") : ""}`}>
            {visible.map((proj) => (
              <div key={proj.title} className="proj-card">
                <div className="proj-img-wrap">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="proj-overlay">
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {proj.tags.map((tag) => (
                        <span key={tag} className="proj-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="proj-card-body">
                  <span className="proj-category">{proj.category}</span>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-title-link"
                  >
                    <h3
                      className="proj-title"
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#FD6F00")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
                    >
                      {proj.title}
                    </h3>
                    <ExternalLink size={15} color="#666" style={{ flexShrink: 0 }} />
                  </a>
                  <p className="proj-desc">{proj.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="proj-controls">
            <button
              className="proj-nav-btn"
              aria-label="Previous project"
              onClick={() => {
                prev();
                resetTimer();
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#FD6F00";
                e.currentTarget.style.color = "#FD6F00";
                e.currentTarget.style.background = "rgba(253,111,0,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                e.currentTarget.style.color = "#888";
                e.currentTarget.style.background = "none";
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="proj-dots">
              {dots.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => {
                    goTo(i, i > current ? "right" : "left");
                    resetTimer();
                  }}
                  style={{
                    width: current === i ? "28px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: current === i ? "#FD6F00" : "rgba(255,255,255,0.2)",
                    cursor: "pointer",
                    padding: 0,
                    transition: "width 0.3s ease, background-color 0.3s ease",
                  }}
                />
              ))}
            </div>

            <button
              className="proj-nav-btn"
              aria-label="Next project"
              onClick={() => {
                next();
                resetTimer();
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#FD6F00";
                e.currentTarget.style.color = "#FD6F00";
                e.currentTarget.style.background = "rgba(253,111,0,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                e.currentTarget.style.color = "#888";
                e.currentTarget.style.background = "none";
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
