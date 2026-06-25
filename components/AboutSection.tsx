"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, Code2, Server, BrainCircuit, Database, Cloud } from "lucide-react";

function useCircleSize() {
  const [size, setSize] = useState(150);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w <= 360) setSize(92);
      else if (w <= 480) setSize(105);
      else if (w <= 640) setSize(115);
      else if (w <= 768) setSize(125);
      else if (w <= 1024) setSize(135);
      else setSize(150);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return size;
}

function CircleProgress({
  percentage,
  label,
  Icon,
  delay = 0,
  size,
}: {
  percentage: number;
  label: string;
  Icon: React.ElementType;
  delay?: number;
  size: number;
}) {
  const [animated, setAnimated] = useState(false);
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const strokeWidth = Math.max(8, Math.round(size * 0.073));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated ? (current / 100) * circumference : circumference);
  const iconSize = Math.round(size * 0.26);
  const percentFontSize = Math.round(size * 0.19);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  useEffect(() => {
    if (!animated) return;
    const duration = 1800;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(eased * percentage));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [animated, percentage]);

  return (
    <div ref={ref} className="circle-progress-item">
      <div style={{ position: "relative", width: `${size}px`, height: `${size}px` }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)", display: "block" }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#FD6F00"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.4,0,0.2,1)" }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={iconSize} color="#FD6F00" strokeWidth={1.6} />
        </div>
      </div>
      <p
        style={{
          color: "#FD6F00",
          fontSize: `${percentFontSize}px`,
          fontWeight: 900,
          margin: 0,
          lineHeight: 1,
        }}
      >
        {current}%
      </p>
      <p className="circle-progress-label">{label}</p>
    </div>
  );
}

export default function AboutSection() {
  const circleSize = useCircleSize();

  const skills = [
    { percentage: 95, label: "React / Next.js", Icon: Code2 },
    { percentage: 90, label: "Node / Express", Icon: Server },
    { percentage: 85, label: "Python / ML", Icon: BrainCircuit },
    { percentage: 80, label: "MongoDB / SQL", Icon: Database },
    { percentage: 75, label: "DevOps / Cloud", Icon: Cloud },
  ];

  return (
    <>
      <style>{`
        .about-section-inner {
          padding: clamp(60px, 8vw, 100px) clamp(16px, 5vw, 80px);
        }

        .about-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 70px);
        }

        .about-header-title {
          color: #ffffff;
          font-size: clamp(26px, 5vw, 46px);
          font-weight: 900;
          margin: 0 0 12px;
          line-height: 1.1;
        }

        .about-header-sub {
          color: #888;
          font-size: clamp(13px, 1.6vw, 15px);
          margin: 0;
        }

        .about-header-accent {
          width: clamp(48px, 8vw, 60px);
          height: 3px;
          background: linear-gradient(90deg, #fd6f00, #ca5900);
          border-radius: 2px;
          margin: 16px auto 0;
        }

        .about-wrapper {
          display: flex;
          align-items: center;
          gap: clamp(32px, 6vw, 100px);
          max-width: 1500px;
          margin: 0 auto clamp(40px, 6vw, 80px);
        }

        .about-image-col {
          flex-shrink: 0;
          width: min(550px, 42vw);
          display: flex;
          justify-content: center;
        }

        .about-image-circle {
          position: relative;
          width: min(600px, 100%);
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: #1a1a1a;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
        }

        .about-text-col {
          flex: 1;
          min-width: 0;
        }

        .about-text-primary {
          color: #cccccc;
          font-size: clamp(14px, 1.6vw, 17.5px);
          line-height: 1.85;
          text-align: justify;
          margin: 0 0 clamp(16px, 2.5vw, 24px);
        }

        .about-text-secondary {
          color: #cccccc;
          font-size: clamp(13px, 1.5vw, 15.5px);
          line-height: 1.85;
          text-align: justify;
          margin: 0 0 clamp(28px, 4vw, 40px);
        }

        .about-cv-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #fd6f00;
          color: #ffffff;
          font-weight: 700;
          font-size: clamp(13px, 1.5vw, 15px);
          padding: clamp(12px, 1.5vw, 14px) clamp(24px, 3vw, 32px);
          border-radius: 6px;
          text-decoration: none;
          transition: background-color 0.2s, transform 0.2s;
        }

        .skills-row {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: clamp(20px, 4vw, 40px);
          max-width: 1200px;
          margin: 0 auto;
          padding-top: clamp(12px, 2vw, 20px);
        }

        .circle-progress-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(10px, 1.5vw, 16px);
          min-width: 0;
        }

        .circle-progress-label {
          color: #aaaaaa;
          font-size: clamp(11px, 1.3vw, 13px);
          margin: 0;
          text-align: center;
          line-height: 1.4;
          word-break: break-word;
        }

        @media (max-width: 1200px) {
          .skills-row {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            max-width: 720px;
          }
        }

        @media (max-width: 1024px) {
          .about-image-col {
            width: min(380px, 40vw);
          }
        }

        @media (max-width: 768px) {
          .about-wrapper {
            flex-direction: column;
            align-items: center;
            gap: clamp(28px, 5vw, 40px);
          }

          .about-image-col {
            width: min(320px, 75vw);
          }

          .about-text-col {
            width: 100%;
          }

          .about-text-primary,
          .about-text-secondary {
            text-align: left;
          }

          .skills-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            max-width: 420px;
          }
        }

        @media (max-width: 480px) {
          .about-section-inner {
            padding: 48px 16px;
          }

          .about-image-col {
            width: min(260px, 80vw);
          }

          .skills-row {
            gap: 16px 24px;
          }
        }

        @media (max-width: 360px) {
          .about-section-inner {
            padding: 40px 12px;
          }

          .about-image-col {
            width: min(220px, 85vw);
          }

          .skills-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px 16px;
          }
        }

        @media (hover: none) {
          .about-cv-btn:hover {
            transform: none !important;
          }
        }
      `}</style>

      <section
        id="about-me"
        style={{ backgroundColor: "#111111", position: "relative", overflow: "hidden" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(253,111,0,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="about-section-inner">
          <div className="about-header">
            <h2 className="about-header-title">
              About{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #984300 0%, #FD6F00 46%, #CA5900 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Me
              </span>
            </h2>
            <p className="about-header-sub">Full Stack Ai Developer · MERN Stack · ML Engineer</p>
            <div className="about-header-accent" />
          </div>

          <div className="about-wrapper">
            <div className="about-image-col">
              <div className="about-image-circle">
                <Image
                  src="/me.png"
                  alt="SM Kafi Anam"
                  fill
                  sizes="(max-width: 768px) 75vw, (max-width: 1024px) 40vw, 550px"
                  style={{ objectFit: "cover", objectPosition: "top center", filter: "grayscale(100%)" }}
                />
              </div>
            </div>

            <div className="about-text-col">
              <p className="about-text-primary">
                I&apos;m{" "}
                <span style={{ color: "#FD6F00", fontWeight: 700 }}>SM Kafi Anam</span>, a Full Stack AI
                Developer and ML Engineer and a graduate of{" "}
                <span style={{ color: "#ffffff", fontWeight: 600 }}>BRAC University</span>. I build complete
                digital products—from responsive, animated frontends in React and Next.js to scalable backend
                architectures. My experience spans complex eCommerce platforms, secure banking transaction
                systems, and efficient tool management solutions, all engineered for performance and scalability.
              </p>
              <p className="about-text-secondary">
                Specializing at the intersection of AI and Web development, I utilize React to build interactive,
                real-time user experiences, including collaborative coding environments and video-integrated
                dashboards. My ML expertise includes developing Bangla speech-to-text systems for call centers and
                implementing advanced sentiment and quality analysis models. Whether I am fine-tuning language
                models or architecting full-stack applications, my goal remains the same: to build systems that
                are fast, intuitive, and built to last.
              </p>

              <a
                href="https://drive.google.com/file/d/1pQofmXw5VVz-4pqIJoYIg_AUlmkm-XL_/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="about-cv-btn"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#e56300";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#FD6F00";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Download size={16} />
                Download CV
              </a>
            </div>
          </div>

          <div className="skills-row">
            {skills.map((s, i) => (
              <CircleProgress
                key={s.label}
                percentage={s.percentage}
                label={s.label}
                Icon={s.Icon}
                delay={i * 160}
                size={circleSize}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
