"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  Globe2,
  Layers3,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import portrait from "../assets/myPhoto.jpeg";

const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "UI/UX Designer",
  "Problem Solver",
];

const projects = [
  {
    number: "01",
    title: "Grade Calculator",
    description:
      "A C++ program for calculating student grades, built with object-oriented principles and file handling.",
    tags: ["C++", "OOP", "File handling"],
    href: "https://github.com/yukishan87-Kishan/grade-calculator",
    label: "GitHub",
    className: "project-card--feature",
    artwork: "grade-art",
    icon: Code2,
  },
  {
    number: "02",
    title: "Portfolio Website",
    description:
      "A responsive personal website made with HTML, CSS, and JavaScript to share my work and interests.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/yukishan87-Kishan/portfolio",
    label: "GitHub",
    className: "",
    artwork: "portfolio-art",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Problem solving",
    description:
      "I enjoy working through data structures and algorithms and turning tricky problems into clear solutions.",
    tags: ["DSA", "Java", "C++"],
    href: "https://github.com/yukishan87-Kishan",
    label: "Explore GitHub",
    className: "",
    artwork: "problem-art",
    icon: Layers3,
  },
  {
    number: "04",
    title: "What’s next",
    description:
      "I’m always learning, building small experiments, and looking for the next interesting thing to make.",
    tags: ["Learning", "Building", "Curious"],
    href: "mailto:yukishan87@gmail.com?subject=Let%27s%20build%20something",
    label: "Let’s talk",
    className: "project-card--wide",
    artwork: "next-art",
    icon: ArrowDownRight,
  },
];

const services = [
  {
    number: "01",
    category: "DESIGN",
    title: "UI/UX Design",
    id: "room-design",
    projects: [
      {
        image:
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=700&q=80",
        alt: "Mobile app interface displayed on a phone",
        title: "Expense Tracker App",
        description:
          "A clearer, calmer way to keep up with everyday spending.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80",
        alt: "Financial dashboard with charts and analytics",
        title: "Fintech Dashboard",
        description:
          "Complex financial insights made easy to scan and understand.",
      },
    ],
  },
  {
    number: "02",
    category: "BUILD",
    title: "App Development",
    id: "room-apps",
    projects: [
      {
        image:
          "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80",
        alt: "Colorful retro arcade game cabinet",
        title: "Brick Breaker Game",
        description: "A lively arcade classic rebuilt for quick, satisfying play.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=700&q=80",
        alt: "Dice used for a tabletop game",
        title: "Dice App",
        description: "A tiny, playful companion for your next game night.",
      },
    ],
  },
  {
    number: "03",
    category: "WEB",
    title: "Web Development",
    id: "room-web",
    projects: [
      {
        image:
          "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=700&q=80",
        alt: "Responsive website layout on a computer screen",
        title: "Portfolio Website",
        description: "A responsive home for standout work and ideas.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80",
        alt: "Customer completing an online payment",
        title: "E-commerce Website",
        description: "A smooth storefront from first browse to checkout.",
      },
    ],
  },
  {
    number: "04",
    category: "CREATE",
    title: "Graphic Design",
    id: "room-graphics",
    projects: [
      {
        image:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80",
        alt: "Bold, colorful brand identity design",
        title: "Brand Identity",
        description: "A distinctive visual language built to be remembered.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=700&q=80",
        alt: "Social media content displayed on a phone",
        title: "Social Media Kit",
        description: "Scroll-stopping templates with a consistent voice.",
      },
    ],
  },
];

const skillGroups = [
  { title: "Languages", skills: ["Java", "C++", "Python"] },
  { title: "Web", skills: ["HTML", "CSS", "JavaScript"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code"] },
  { title: "Strengths", skills: ["Data structures", "OOP", "Problem solving"] },
];

function LocalClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    };

    updateTime();
    const timer = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2.5 text-xs text-muted sm:text-sm">
      <span className="status-dot" aria-hidden="true" />
      <span>Available for work</span>
      <span className="clock-divider" aria-hidden="true" />
      <time aria-label="Your local time">{time}</time>
    </div>
  );
}

function RoleCard() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="role-card" aria-label={`I am a ${roles[roleIndex]}`}>
      <div className="spiral-rings" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="role-card-inner">
        <span className="role-card-caption">CURRENTLY EXPLORING</span>
        <div className="role-flip-window" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={roles[roleIndex]}
              className="role-title"
              initial={{ rotateX: -85, opacity: 0, y: 12 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={{ rotateX: 85, opacity: 0, y: -12 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="role-card-index">0{roleIndex + 1} / 04</span>
      </div>
    </div>
  );
}

function SkillsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="skills-title"
            className="skills-modal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">A FEW THINGS IN MY TOOLKIT</p>
                <h2 id="skills-title" className="mt-2 text-3xl font-semibold tracking-tight">
                  My ability card
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close skills"
                onClick={onClose}
                className="icon-button"
              >
                <X size={18} />
              </button>
            </div>
            <div className="skills-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="modal-note">
              Always adding something new. Have a project in mind?{" "}
              <a href="#contact" onClick={onClose}>
                Let’s talk <ArrowUpRight size={14} />
              </a>
            </p>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const Icon = project.icon;
  return (
    <motion.article
      className={`project-card ${project.className}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
    >
      <div className={`project-art ${project.artwork}`} aria-hidden="true">
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <span className="art-index">{project.number}</span>
        <div className="art-symbol">
          <Icon size={28} strokeWidth={1.5} />
        </div>
      </div>
      <div className="project-copy">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span className="project-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noreferrer" : undefined}>
          {project.label}
          <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="project-hover-wash" aria-hidden="true" />
    </motion.article>
  );
}

function ServicesSection() {
  const [openDoor, setOpenDoor] = useState<number | null>(null);
  const doorButtons = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (openDoor === null) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenDoor(null);
      doorButtons.current[openDoor]?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [openDoor]);

  return (
    <section
      id="services"
      className="services-section"
      aria-labelledby="services-title"
    >
      <div className="services-heading">
        <p className="services-eyebrow">A little curiosity goes a long way</p>
        <h2 id="services-title">Magic happens behind the doors</h2>
        <p className="services-intro">
          Pick a door and step into a few things I’ve made.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => {
          const isOpen = openDoor === index;

          return (
            <article
              className={`door-card${isOpen ? " is-open" : ""}`}
              key={service.id}
            >
              <div className="door-scene">
                <div
                  className="door-room"
                  id={service.id}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="door-room-heading">
                    <span>Selected work · {service.number}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <div className="door-projects">
                    {service.projects.map((project) => (
                      <article className="door-project" key={project.title}>
                        <img
                          src={project.image}
                          alt={project.alt}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="door-project-copy">
                          <h4>{project.title}</h4>
                          <p>{project.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                  <button
                    className="door-close"
                    type="button"
                    aria-label={`Close ${service.title} door`}
                    onClick={() => {
                      setOpenDoor(null);
                      doorButtons.current[index]?.focus();
                    }}
                  >
                    ×
                  </button>
                </div>
                <button
                  className="door-face"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={service.id}
                  ref={(element) => {
                    doorButtons.current[index] = element;
                  }}
                  onClick={() =>
                    setOpenDoor((current) => (current === index ? null : index))
                  }
                >
                  <span className="door-number">
                    {service.number} / {service.category}
                  </span>
                  <span className="door-title">{service.title}</span>
                  <span className="door-hint">
                    Click to open <span aria-hidden="true">↗</span>
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Portfolio() {
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yukishan87@gmail.com");
      setCopied(true);
    } catch (error) {
      console.error("Could not copy email address to clipboard.", error);
    }
  };

  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <div className="nav-inner">
          <a className="wordmark" href="#home" aria-label="Kishan, home">
            KY<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
          <LocalClock />
        </div>
      </nav>

      <div className="page-shell">
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <motion.div
              className="availability-badge"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="status-dot" />
              Available for work
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              Hi, I’m <span>Kishan.</span>
            </motion.h1>
            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              I am a
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              <RoleCard />
            </motion.div>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
            >
              A computer science student who likes thoughtful interfaces, solving
              problems, and making useful things for the web.
            </motion.p>
            <div className="hero-actions">
              <a className="button-dark" href="#contact">
                Start a project <ArrowRight size={16} />
              </a>
              <a className="text-link" href="#projects">
                See my work <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-footnote">
              <span>BASED IN BENGALURU, INDIA</span>
              <span className="footnote-line" />
              <span>OPEN TO REMOTE</span>
            </div>
          </div>

          <motion.div
            className="portrait-column"
            initial={{ opacity: 0, y: 22, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="portrait-frame">
              <div className="portrait-image">
                <Image
                  src={portrait}
                  alt="Portrait of Kishan Y U"
                  fill
                  priority
                  sizes="(max-width: 800px) 90vw, 45vw"
                />
              </div>
              <div className="portrait-caption">
                <span>THE PERSON BEHIND THE PIXELS</span>
                <span>01 — 04</span>
              </div>
            </div>
            <button
              id="skills"
              type="button"
              className="ability-badge"
              onClick={() => setSkillsOpen(true)}
              aria-haspopup="dialog"
            >
              <span className="ability-icon">
                <Layers3 size={18} />
              </span>
              <span>
                <small>A LITTLE ABOUT WHAT I DO</small>
                <strong>My ability card</strong>
              </span>
              <ArrowUpRight size={17} className="ability-arrow" />
            </button>
          </motion.div>
        </section>

        <ServicesSection />

        <section id="projects" className="projects-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW THINGS I’VE MADE</p>
              <h2>Selected work<span>.</span></h2>
            </div>
            <p className="section-aside">
              Small steps, real curiosity.
              <br />
              Here’s what I’ve been up to.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-card">
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
            <h2>Let’s make it<br /> <span>happen.</span></h2>
            <p className="contact-copy">
              Have an idea, an opportunity, or just want to say hello? My inbox is
              always open.
            </p>
            <div className="contact-actions">
              <a className="button-dark" href="mailto:yukishan87@gmail.com">
                Say hello <ArrowUpRight size={16} />
              </a>
              <button className="copy-email" type="button" onClick={copyEmail}>
                {copied ? <Check size={15} /> : <span className="copy-indicator" />}
                {copied ? "Email copied" : "yukishan87@gmail.com"}
              </button>
            </div>
          </div>
          <div className="contact-doodle" aria-hidden="true">
            <span>GOOD THINGS</span>
            <ArrowDownRight size={38} strokeWidth={1.2} />
            <span>START WITH A HELLO</span>
          </div>
        </section>

        <footer className="site-footer">
          <span className="footer-availability"><span className="status-dot" /> Available for Work</span>
          <span>Remote First / Worldwide</span>
          <span>© 2026 Kishan Y U</span>
        </footer>
      </div>

      <SkillsModal open={skillsOpen} onClose={() => setSkillsOpen(false)} />
    </main>
  );
}

export default Portfolio;
