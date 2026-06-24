"use client";

import Image from "next/image";

// ── Skill card data ────────────────────────────────────────────────────────
const skillCategories = [
  {
    title: "AI & Machine Learning",
    description:
      "Leveraging intelligent algorithms and data-driven models to build predictive systems, analyze complex patterns, and automate decision-making.",
    icons: [
      { src: "/skill/tf.png", alt: "TensorFlow" },
      { src: "/skill/pytorch.png", alt: "PyTorch" },
      { src: "/skill/scikit.png", alt: "Scikit-Learn" },
      { src: "/skill/opencv.png", alt: "OpenCV" },
    ],
    tags: ["NLP", "Computer Vision", "Deep Learning", "Speech Recognition"],
    size: "normal",
  },
  {
    title: "Front-End Development",
    description:
      "Building engaging and user-friendly web interfaces using modern frameworks and technologies with expertise.",
    icons: [
      { src: "/skill/Frame 38.png", alt: "HTML5" },
      { src: "/skill/Frame 40.png", alt: "JavaScript" },
      { src: "/skill/Frame 41.png", alt: "TypeScript" },
      { src: "/skill/Frame 38-1.png", alt: "Next.js" },
      { src: "/skill/Frame 38-3.png", alt: "CSS3" },
      { src: "/skill/Frame 39.png", alt: "React" },
    ],
    size: "normal",
  },
  {
    title: "Styling & Design",
    description:
      "Crafting visually appealing and responsive designs with advanced styling tools and frameworks.",
    icons: [
      { src: "/skill/Frame 38-3.png", alt: "CSS3" },
      { src: "/skill/Frame 40-3.png", alt: "Tailwind" },
      { src: "/skill/Frame 41-2.png", alt: "Bootstrap" },
    ],
    size: "normal",
  },
  {
    title: "Programming Languages",
    description:
      "Proficient in problem-solving and applying programming languages to implement efficient data structures and algorithms.",
    icons: [
      { src: "/skill/Frame 38-9.png", alt: "Python" },
      { src: "/skill/Frame 40-9.png", alt: "C" },
      { src: "/skill/Frame 41-6.png", alt: "C++" },
      { src: "/skill/Frame 40.png", alt: "JavaScript" },
    ],
    size: "normal",
  },
  {
    title: "Back-End Development",
    description:
      "Developing robust server-side logic and APIs to power dynamic and scalable web applications.",
    icons: [
      { src: "/skill/Frame 40-2.png", alt: "Express" },
      { src: "/skill/Frame 41-1.png", alt: "Django" },
      { src: "/skill/node.png", alt: "Node.js" },
    ],
    size: "normal",
  },
  {
    title: "Web Animations",
    description:
      "Creating seamless animations and transitions to enhance user engagement and interactivity.",
    icons: [
      { src: "/skill/three.png", alt: "Three.js" },
      { src: "/skill/r3f.png", alt: "React 3 Fiber" },
    ],
    size: "normal",
  },
  {
    title: "Database Management",
    description:
      "Designing and managing databases to ensure secure and efficient data storage and retrieval.",
    icons: [
      { src: "/skill/Frame 38-10.png", alt: "MySQL" },
      { src: "/skill/Frame 40-10.png", alt: "PostgreSQL" },
      { src: "/skill/Frame 41-7.png", alt: "MongoDB" },
      { src: "/skill/Frame 42-2.png", alt: "Firebase" },
    ],
    size: "normal",
  },
  {
    title: "Cloud & Deployment (Learning)",
    description:
      "Experienced in deploying and managing applications using modern cloud platforms and tools.",
    icons: [
      { src: "/skill/Frame 38-7.png", alt: "GCP" },
      { src: "/skill/Frame 40-6.png", alt: "Azure" },
      { src: "/skill/Frame 41-4.png", alt: "AWS" },
      { src: "/skill/Frame 38-6.png", alt: "Docker" },
      { src: "/skill/Frame 40-7.png", alt: "Vercel" },
      { src: "/skill/Kubernetes.svg", alt: "Kubernetes" },
    ],
    size: "normal",
  },
  {
    title: "Mobile App Development",
    description:
      "Creating cross-platform mobile apps with sleek designs and robust functionalities.",
    icons: [
      { src: "/skill/Frame 38-11.png", alt: "React Native" },
      { src: "/skill/flutter.png", alt: "Flutter" },
    ],
    size: "normal",
  },
  {
    title: "Version Control & Collaboration",
    description:
      "Effectively managing code and collaborating on projects to ensure seamless teamwork.",
    icons: [
      { src: "/skill/Frame 39-1.png", alt: "Git" },
      { src: "/skill/Frame 38-12.png", alt: "GitHub" },
    ],
    size: "normal",
  },
  {
    title: "Testing & Debugging",
    description:
      "Ensuring code quality and reliability through rigorous testing and debugging processes.",
    icons: [{ src: "/skill/Frame 38-8.png", alt: "Postman" }],
    size: "normal",
  },
  {
    title: "UI/UX Design(Learning)",
    description:
      "Designing user-centric interfaces that are intuitive, visually appealing, and easy to navigate.",
    icons: [{ src: "/skill/Frame 38-13.png", alt: "Figma" }],
    tags: ["Prototyping", "Wireframing"],
    size: "normal",
  },
  {
    title: "Core Computer Science Concepts",
    description:
      "Demonstrating a strong foundation in core computer science principles including problem-solving, system design, and efficient computing techniques.",
    icons: [],
    tags: [
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
      "DSA",
      "System Design",
    ],
    size: "wide",
  },
  {
    title: "Personal Development",
    description:
      "Committed to continuous learning and personal growth to excel in both professional and collaborative environments.",
    icons: [],
    tags: ["Time Management", "Problem Solving", "Communication", "Leadership"],
    size: "wide",
  },
];

// ── Single skill card ──────────────────────────────────────────────────────
function SkillCard({
  title,
  description,
  icons,
  tags,
  size,
}: {
  title: string;
  description: string;
  icons: { src: string; alt: string }[];
  tags?: string[];
  size: string;
}) {
  return (
    <div
      className={`skill-card${size === "wide" ? " skill-card-wide" : ""}`}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(253,111,0,0.4)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {icons.length > 0 && (
        <div className="skill-icons-row">
          {icons.map((icon) => (
            <div key={icon.alt} className="skill-icon-wrap">
              <Image
                src={icon.src}
                alt={icon.alt}
                fill
                sizes="(max-width: 480px) 40px, 56px"
                style={{ objectFit: "contain" }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          ))}
        </div>
      )}

      {tags && tags.length > 0 && (
        <div className="skill-tags-row">
          {tags.map((tag) => (
            <span key={tag} className="skill-tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <h3 className="skill-card-title">{title}</h3>
      <p className="skill-card-desc">{description}</p>
    </div>
  );
}

// ── Main section ───────────────────────────────────────────────────────────
export default function SkillsSection() {
  return (
    <>
      <style>{`
        .skills-section {
          background-color: #111111;
          padding: clamp(60px, 8vw, 120px) clamp(16px, 5vw, 80px);
          position: relative;
          overflow: hidden;
        }

        .skills-header {
          text-align: center;
          margin-bottom: clamp(36px, 5vw, 56px);
        }

        .skills-header-label {
          color: #fd6f00;
          font-size: clamp(11px, 1.5vw, 14px);
          font-weight: 600;
          letter-spacing: clamp(2px, 0.4vw, 3px);
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .skills-header-title {
          color: #ffffff;
          font-size: clamp(26px, 5vw, 42px);
          font-weight: 900;
          margin: 0;
          line-height: 1.15;
        }

        .skills-header-accent {
          width: clamp(48px, 8vw, 60px);
          height: 3px;
          background: linear-gradient(90deg, #fd6f00, #ca5900);
          border-radius: 2px;
          margin: 16px auto 0;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(16px, 2vw, 24px);
          max-width: 1700px;
          margin: 0 auto;
          width: 100%;
        }

        .skill-card {
          background-color: #181818;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: clamp(14px, 2vw, 20px);
          padding: clamp(18px, 3vw, 34px);
          display: flex;
          flex-direction: column;
          gap: clamp(12px, 2vw, 18px);
          transition: border-color 0.3s ease, transform 0.3s ease;
          cursor: default;
          min-height: clamp(220px, 28vw, 290px);
          min-width: 0;
        }

        .skill-card-wide {
          grid-column: span 2;
        }

        .skill-icons-row {
          display: flex;
          align-items: center;
          gap: clamp(6px, 1.2vw, 10px);
          flex-wrap: wrap;
        }

        .skill-icon-wrap {
          position: relative;
          width: clamp(40px, 6vw, 56px);
          height: clamp(40px, 6vw, 56px);
          flex-shrink: 0;
        }

        .skill-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: clamp(6px, 1vw, 8px);
        }

        .skill-tag {
          font-size: clamp(10px, 1.4vw, 12px);
          color: #aaa;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: clamp(3px, 0.6vw, 4px) clamp(8px, 1.5vw, 12px);
          background-color: rgba(255, 255, 255, 0.03);
          line-height: 1.4;
        }

        .skill-card-title {
          color: #ffffff;
          font-size: clamp(16px, 2.2vw, 22px);
          font-weight: 700;
          line-height: 1.35;
          margin: 0;
          word-break: break-word;
        }

        .skill-card-desc {
          color: #9a9a9a;
          font-size: clamp(13px, 1.4vw, 15px);
          line-height: 1.75;
          margin: 0;
        }

        /* Large desktop */
        @media (max-width: 1400px) {
          .skills-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        /* Tablet landscape / small laptop */
        @media (max-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .skill-card {
            min-height: clamp(200px, 32vw, 260px);
          }
        }

        /* Tablet portrait */
        @media (max-width: 768px) {
          .skills-section {
            padding: clamp(50px, 10vw, 70px) clamp(20px, 4vw, 32px);
          }

          .skill-card-wide {
            grid-column: span 2;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }

          .skill-card-wide {
            grid-column: span 1;
          }

          .skill-card {
            min-height: unset;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .skills-section {
            padding: 48px 16px;
          }

          .skills-header {
            margin-bottom: 32px;
          }

          .skill-card {
            padding: 20px 18px;
            gap: 14px;
            border-radius: 16px;
          }

          .skill-icon-wrap {
            width: 38px;
            height: 38px;
          }
        }

        /* Very small phones */
        @media (max-width: 360px) {
          .skills-section {
            padding: 40px 12px;
          }

          .skill-card {
            padding: 16px 14px;
          }

          .skill-card-title {
            font-size: 15px;
          }

          .skill-card-desc {
            font-size: 12px;
          }
        }

        /* Touch devices — skip hover lift */
        @media (hover: none) {
          .skill-card:hover {
            transform: none !important;
          }
        }
      `}</style>

      <section id="skills" className="skills-section">
        <div className="skills-header">
          <p className="skills-header-label">What I Know</p>
          <h2 className="skills-header-title">
            My{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #984300 0%, #FD6F00 46%, #CA5900 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Skills
            </span>
          </h2>
          <div className="skills-header-accent" />
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <SkillCard key={cat.title} {...cat} />
          ))}
        </div>
      </section>
    </>
  );
}
