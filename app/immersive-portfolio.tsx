"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Box, ArrowUpRight } from "lucide-react";
import { ProjectRequestForm } from "./project-request-form";
import {
  TechnologyExperience,
  ProjectQuestions,
} from "./technology-experience";
import { Office } from "./hq/office";
import { services } from "./hq/services";
import { Brand, Navigation, sections } from "./hq/navigation";
import type { Section } from "./hq/types";
import "./hq/hq.css";
type ProjectFilter = "all" | "platforms" | "security" | "systems";
type WallFrame = { position: [number, number]; size: [number, number] };
type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  file: string;
  preview: string;
  featured?: boolean;
  frame?: WallFrame;
};

const certificates: CertificateItem[] = [
  {
    id: "introduction-to-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    file: "/certificates/files/introduction-to-cybersecurity.pdf",
    preview: "/certificates/previews/introduction-to-cybersecurity.jpg",
    featured: true,
    frame: { position: [5.15, 4.75], size: [1.54, 1.18] },
  },
  {
    id: "cybersafe-untuk-rakyat",
    title: "CyberSAFE untuk Rakyat",
    issuer: "Ministry of Digital",
    file: "/certificates/files/cybersafe-untuk-rakyat.pdf",
    preview: "/certificates/previews/cybersafe-untuk-rakyat.jpg",
    featured: true,
    frame: { position: [6.87, 4.75], size: [1.54, 1.18] },
  },
  {
    id: "anugerah-perak-melaka-2026",
    title: "Anugerah Perak",
    issuer: "Hari Inovasi Kebangsaan @Melaka 2026",
    file: "/certificates/files/anugerah-perak-melaka-2026.png",
    preview: "/certificates/previews/anugerah-perak-melaka-2026.png",
    featured: true,
    frame: { position: [6.01, 2.95], size: [1.14, 1.66] },
  },
  {
    id: "ignite26-bronze-award",
    title: "Bronze Award - IGNITE'26",
    issuer: "CyberGuard AI Platform · MiCoST",
    file: "/certificates/previews/ignite26-bronze-award.png",
    preview: "/certificates/previews/ignite26-bronze-award.png",
  },
  {
    id: "ssm-registration",
    title: "SSM Business Registration",
    issuer: "Suruhanjaya Syarikat Malaysia",
    file: "/certificates/previews/ssm-registration-redacted.jpg",
    preview: "/certificates/previews/ssm-registration-redacted.jpg",
    featured: true,
    frame: { position: [-5.1, 3.75], size: [1.12, 1.65] },
  },
  {
    id: "ai-fluency",
    title: "AI Fluency",
    issuer: "Course certificate",
    file: "/certificates/files/ai-fluency.pdf",
    preview: "/certificates/previews/ai-fluency.jpg",
  },
  {
    id: "ai-safety",
    title: "AI Safety",
    issuer: "Course certificate",
    file: "/certificates/files/ai-safety.pdf",
    preview: "/certificates/previews/ai-safety.jpg",
  },
  {
    id: "blockchain",
    title: "Blockchain",
    issuer: "Course certificate",
    file: "/certificates/files/blockchain.pdf",
    preview: "/certificates/previews/blockchain.jpg",
  },
  {
    id: "python-and-html",
    title: "Python and HTML",
    issuer: "SoloLearn",
    file: "/certificates/files/python-and-html.pdf",
    preview: "/certificates/previews/python-and-html.jpg",
  },
  {
    id: "cloud-untuk-rakyat",
    title: "Cloud untuk Rakyat",
    issuer: "Course certificate",
    file: "/certificates/files/cloud-untuk-rakyat.pdf",
    preview: "/certificates/previews/cloud-untuk-rakyat.jpg",
  },
  {
    id: "computer-hardware-basics",
    title: "Computer Hardware Basics",
    issuer: "Course certificate",
    file: "/certificates/files/computer-hardware-basics.pdf",
    preview: "/certificates/previews/computer-hardware-basics.jpg",
  },
  {
    id: "creating-compelling-reports",
    title: "Creating Compelling Reports",
    issuer: "Course certificate",
    file: "/certificates/files/creating-compelling-reports.pdf",
    preview: "/certificates/previews/creating-compelling-reports.jpg",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    issuer: "Course certificate",
    file: "/certificates/files/generative-ai.pdf",
    preview: "/certificates/previews/generative-ai.jpg",
  },
  {
    id: "cisco-packet-tracer",
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Course certificate",
    file: "/certificates/files/cisco-packet-tracer.pdf",
    preview: "/certificates/previews/cisco-packet-tracer.jpg",
  },
  {
    id: "introduction-to-html",
    title: "Introduction to HTML",
    issuer: "SoloLearn",
    file: "/certificates/files/introduction-to-html.jpg",
    preview: "/certificates/previews/introduction-to-html.jpg",
  },
  {
    id: "introduction-to-iot",
    title: "Introduction to IoT",
    issuer: "Course certificate",
    file: "/certificates/files/introduction-to-iot.pdf",
    preview: "/certificates/previews/introduction-to-iot.jpg",
  },
  {
    id: "introduction-to-modern-ai",
    title: "Introduction to Modern AI",
    issuer: "Course certificate",
    file: "/certificates/files/introduction-to-modern-ai.pdf",
    preview: "/certificates/previews/introduction-to-modern-ai.jpg",
  },
  {
    id: "kasuzaz-cyber-security",
    title: "Cyber Security",
    issuer: "KASUZAZ",
    file: "/certificates/files/kasuzaz-cyber-security.pdf",
    preview: "/certificates/previews/kasuzaz-cyber-security.jpg",
  },
  {
    id: "operating-systems-basics",
    title: "Operating Systems Basics",
    issuer: "Course certificate",
    file: "/certificates/files/operating-systems-basics.pdf",
    preview: "/certificates/previews/operating-systems-basics.jpg",
  },
  {
    id: "sijil-hikm26",
    title: "Sijil Penghargaan HIKM26",
    issuer: "Karnival TVET Negeri Melaka 2026",
    file: "/certificates/files/sijil-hikm26.pdf",
    preview: "/certificates/previews/sijil-hikm26.jpg",
  },
  {
    id: "sijil-kehadiran-inovasi-2026",
    title: "Sijil Kehadiran",
    issuer: "Hari Inovasi Kebangsaan @Melaka 2026",
    file: "/certificates/files/sijil-kehadiran-inovasi-2026.png",
    preview: "/certificates/previews/sijil-kehadiran-inovasi-2026.png",
  },
  {
    id: "introduction-to-python",
    title: "Introduction to Python",
    issuer: "SoloLearn",
    file: "/certificates/files/introduction-to-python.jpg",
    preview: "/certificates/previews/introduction-to-python.jpg",
  },
];

const projects = [
  {
    id: "micostskills",
    name: "MiCoSTSkills",
    type: "TVET information portal",
    status: "Live website",
    category: "platforms" as const,
    description:
      "A structured portal bringing programmes, admissions and digital services together for the MiCoST community.",
    mark: "MS",
    tone: "mint",
    logo: "/projects/micostskills-logo.png",
    image: "/projects/micostskills.png",
    imageFit: "cover" as const,
    url: "https://micostskills.kasuzaz.my/",
  },
  {
    id: "cyberguard",
    name: "CyberGuard AI",
    type: "Cybersecurity awareness",
    status: "Live website",
    category: "security" as const,
    description:
      "An AI-supported learning concept for security awareness, guided practice and safer digital habits.",
    mark: "CG",
    tone: "rose",
    logo: "/projects/cyberguard-ai-logo.png",
    image: "/projects/cyberguard-ai.png",
    imageFit: "contain" as const,
    url: "https://cyberguard-ai.kasuzaz.my/",
  },
  {
    id: "fox-clan",
    name: "Fox Clan",
    type: "Community website",
    status: "Live website",
    category: "platforms" as const,
    description:
      "A public website for the Fox Clan community, featuring its identity and online presence.",
    mark: "FOX",
    tone: "rose",
    logo: "/projects/fox-clan-logo.png",
    image: "/projects/fox-clan.png",
    imageFit: "cover" as const,
    url: "https://fox-clan.kasuzaz.my/",
  },
  {
    id: "merlimau-kita",
    name: "Merlimau Kita",
    type: "Local community platform",
    status: "Live website",
    category: "platforms" as const,
    description:
      "A community focused website connecting people with Merlimau and local information.",
    mark: "MK",
    tone: "mint",
    logo: "/projects/merlimau-kita-logo.png",
    image: "/projects/merlimau-kita.png",
    imageFit: "contain" as const,
    url: "https://merlimau-kita.kasuzaz.my/",
  },
  {
    id: "exposure-hacker",
    name: "Exposure Hacker",
    type: "Cybersecurity education",
    status: "Live website",
    category: "security" as const,
    description:
      "A cybersecurity awareness site highlighting digital threats and safer online habits.",
    mark: "EH",
    tone: "blue",
    logo: "/projects/exposure-hacker-logo.png",
    image: "/projects/exposure-hacker.png",
    imageFit: "cover" as const,
    url: "https://exposure-hacker.kasuzaz.my/",
  },
];

const capabilities = [
  {
    code: "01",
    title: "Digital experience",
    subtitle: "Websites · portals · design systems",
    copy: "Clear, responsive interfaces that help people find what they need and take the next step.",
    icon: "◫",
  },
  {
    code: "02",
    title: "Systems & automation",
    subtitle: "Custom software · integrations · AI",
    copy: "Practical tools and connected workflows shaped around how your team already works.",
    icon: "⌘",
  },
  {
    code: "03",
    title: "Infrastructure",
    subtitle: "Cloud · servers · deployment",
    copy: "A considered technical foundation with deployment, monitoring and recovery in view.",
    icon: "▤",
  },
  {
    code: "04",
    title: "Security",
    subtitle: "Hardening · access · assessment",
    copy: "Security built into system decisions, access design and authorised reviews.",
    icon: "◇",
  },
  {
    code: "05",
    title: "Ongoing support",
    subtitle: "Maintenance · guidance · growth",
    copy: "Direct technical support to keep your digital tools useful after launch.",
    icon: "↗",
  },
];

export function ImmersivePortfolio() {
  const [mode, setMode] = useState<"standard" | "welcome" | "office">(
    "standard",
  );
  const [failed, setFailed] = useState(false);
  const [zone, setZone] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [activeProject, setActiveProject] = useState(projects[0].id);
  const [activeCapability, setActiveCapability] = useState(0);
  const [clock, setClock] = useState("00:00");
  useEffect(() => {
    const updateClock = () =>
      setClock(
        new Intl.DateTimeFormat("en-MY", {
          timeZone: "Asia/Kuala_Lumpur",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  function openSection(id: Section | "top", index?: number) {
    setFocus(index ?? null);
    setMode("standard");
    const dest = index !== undefined ? "solution-" + services[index].no : id;
    if (location.hash !== "#" + dest) history.pushState(null, "", "#" + dest);
    requestAnimationFrame(() => {
      const target = document.getElementById(dest);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: "instant" });
    });
  }
  function enter(index?: number) {
    setZone(index ?? null);
    setMode("office");
    history.pushState(null, "", "#office");
  }
  useEffect(() => {
    function sync() {
      const hash = location.hash.slice(1);
      const id =
        hash === "work" ? "projects" : hash === "company" ? "about" : hash;
      const index = services.findIndex((s) => "solution-" + s.no === id);
      if (id === "office") {
        setZone(null);
        setMode("office");
      } else if (
        id === "top" ||
        sections.some((s) => s[0] === id) ||
        index >= 0
      ) {
        setMode("standard");
        setFocus(index < 0 ? null : index);
        requestAnimationFrame(() =>
          document.getElementById(id)?.scrollIntoView({ behavior: "instant" }),
        );
      } else if (!hash) setMode("welcome");
    }
    const init = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(init);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  useEffect(() => {
    if (mode !== "standard") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
    document
      .querySelectorAll(".scroll-reveal,.hq-section")
      .forEach((el) => observer.observe(el));
    function key(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if (e.key === "Escape" && !failed) {
        history.pushState(null, "", location.pathname);
        setMode("welcome");
      }
      if (
        (location.hash === "#experience" ||
          document.activeElement?.closest("#experience")) &&
        (e.key === "ArrowLeft" || e.key === "ArrowRight")
      )
        setActiveCapability(
          (i) =>
            (i + (e.key === "ArrowRight" ? 1 : capabilities.length - 1)) %
            capabilities.length,
        );
    }
    window.addEventListener("keydown", key);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", key);
    };
  }, [mode, failed]);
  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);
  const selectedProject =
    projects.find((project) => project.id === activeProject) ?? projects[0];
  const capability = capabilities[activeCapability];

  return (
    <main className="hq">
      {mode !== "standard" && (
        <Office
          key={mode}
          clock={clock}
          direct={mode === "office"}
          zone={zone}
          open={openSection}
          fallback={() => {
            setFailed(true);
            setMode("standard");
          }}
        />
      )}
      <div
        className="hq-web"
        id="top"
        hidden={mode !== "standard"}
        tabIndex={-1}
      >
        <a href="#solutions" className="skip-link">
          Skip to content
        </a>
        <header className="hq-header">
          <Brand />
          <Navigation open={openSection} />
          <button className="hq-btn primary" onClick={() => enter()}>
            <Box />
            Explore Office
          </button>
        </header>
        {failed && (
          <p className="hq-alert" role="status">
            3D is unavailable or running slowly. You&apos;re in Standard View.
          </p>
        )}
        <div className="hq-front">
          <p className="hq-label">
            <i />
            KASUZAZ TECHNOLOGY · MELAKA, MALAYSIA
          </p>
          <h1>
            Secure. Build.
            <br />
            <em>Transform.</em>
          </h1>
          <div className="hq-actions">
            <a href="#contact" className="hq-btn primary">
              Start a project <ArrowUpRight />
            </a>
            <a className="hq-btn" href="#solutions">
              Solutions
            </a>
          </div>
        </div>
        <section className="hq-section" id="solutions" tabIndex={-1}>
          <header className="section-intro">
            <p>Virtual Headquarters</p>
            <h2>Solutions</h2>
          </header>
          <div className="hq-grid">
            {services.map((s, i) => (
              <article
                className={i === focus ? "chosen" : ""}
                id={"solution-" + s.no}
                tabIndex={-1}
                key={s.no}
              >
                <small>ZONE {s.no}</small>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <div>{s.tags.join(" · ")}</div>
                <button onClick={() => enter(i)}>
                  <Box /> Visit zone
                </button>
                <a href="#contact">
                  Contact <ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
        </section>
        <TechnologyExperience />
        <section id="projects" tabIndex={-1} className="hq-section">
          {" "}
          <div className="terminal-content projects-content">
            <header className="section-intro">
              <p>01 / SELECTED WORK</p>
              <h2>Projects</h2>
              <span>Ideas made useful.</span>
            </header>
            <div className="project-filters" aria-label="Filter projects">
              {(
                ["all", "platforms", "security", "systems"] as ProjectFilter[]
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  onClick={() => {
                    setFilter(item);
                    const first =
                      item === "all"
                        ? projects[0]
                        : projects.find((project) => project.category === item);
                    if (first) setActiveProject(first.id);
                  }}
                >
                  <small>
                    {item === "all"
                      ? String(projects.length).padStart(2, "0")
                      : String(
                          projects.filter(
                            (project) => project.category === item,
                          ).length,
                        ).padStart(2, "0")}
                  </small>
                  {item}
                </button>
              ))}
            </div>
            <div className="project-browser">
              <div
                className="project-list"
                aria-label="Selected Kasuzaz projects"
              >
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    className={`project-row ${activeProject === project.id ? "is-selected" : ""}`}
                    aria-pressed={activeProject === project.id}
                    onClick={() => setActiveProject(project.id)}
                  >
                    <span className={`project-mark mark-${project.tone}`}>
                      <Image
                        className="project-mark-image"
                        src={project.logo}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 31px, 42px"
                      />
                    </span>
                    <span className="project-row-copy">
                      <strong>{project.name}</strong>
                      <small>{project.type}</small>
                    </span>
                    <span className="project-row-arrow">↗</span>
                  </button>
                ))}
              </div>
              {filteredProjects.length === 0 ? (
                <p role="status">No projects in this category.</p>
              ) : (
                <article className="project-detail" key={selectedProject.id}>
                  <div className={`project-art art-${selectedProject.tone}`}>
                    <Image
                      className={`project-art-image image-${selectedProject.imageFit}`}
                      src={selectedProject.image}
                      alt={`${selectedProject.name} website preview`}
                      fill
                      sizes="(max-width: 700px) 90vw, 55vw"
                    />
                    <div className="project-art-shade" />
                    <small>
                      KASUZAZ / PROJECT 0{projects.indexOf(selectedProject) + 1}
                    </small>
                  </div>
                  <p className="project-type">{selectedProject.type}</p>
                  <h3>{selectedProject.name}</h3>
                  <p className="project-description">
                    {selectedProject.description}
                  </p>
                  <span className="project-status">
                    <i /> {selectedProject.status}
                  </span>
                  <a
                    className="text-cta"
                    href={selectedProject.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit website <span>↗</span>
                  </a>
                  <a
                    className="text-cta project-discuss-link"
                    href="#contact"
                    onClick={() => openSection("contact")}
                  >
                    Discuss a similar project <span>↗</span>
                  </a>
                </article>
              )}
            </div>
          </div>
        </section>
        <section id="experience" tabIndex={-1} className="hq-section">
          {" "}
          <div className="terminal-content experience-content">
            <header className="section-intro">
              <p>02 / CAPABILITIES</p>
              <h2>Experience</h2>
              <span>One connected technology partner.</span>
            </header>
            <div className="experience-layout">
              <div className="experience-visual">
                <div className={`experience-glyph glyph-${activeCapability}`}>
                  <span>{capability.icon}</span>
                  <i />
                  <i />
                  <i />
                </div>
                <small>CAPABILITY / {capability.code}</small>
              </div>
              <article className="experience-detail">
                <p>{capability.code} / KASUZAZ TECHNOLOGY</p>
                <h3>{capability.title}</h3>
                <span className="experience-subtitle">
                  {capability.subtitle}
                </span>
                <p className="experience-copy">{capability.copy}</p>
                <a
                  className="text-cta"
                  href="#contact"
                  onClick={() => openSection("contact")}
                >
                  Talk about your needs <span>↗</span>
                </a>
              </article>
            </div>
            <div className="badge-controls">
              <button
                type="button"
                aria-label="Previous capability"
                onClick={() =>
                  setActiveCapability(
                    (activeCapability + capabilities.length - 1) %
                      capabilities.length,
                  )
                }
              >
                ←
              </button>
              <span>
                {capability.code} <i>/</i>{" "}
                {String(capabilities.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next capability"
                onClick={() =>
                  setActiveCapability(
                    (activeCapability + 1) % capabilities.length,
                  )
                }
              >
                →
              </button>
            </div>
          </div>
        </section>
        <section id="about" tabIndex={-1} className="hq-section">
          {" "}
          <div className="terminal-content about-content">
            <header className="section-intro">
              <p>03 / THE STUDIO</p>
              <h2>About</h2>
              <span>Local roots. Connected thinking.</span>
            </header>
            <div className="about-layout">
              <div className="founder-card">
                <div className="founder-avatar">
                  <Image
                    src="/aizul-haziq-profile.png"
                    alt="Muhammad Aizul Haziq"
                    fill
                    sizes="(max-width: 520px) 74px, 118px"
                  />
                  <span aria-hidden="true">↗</span>
                </div>
                <small>FOUNDER / LEAD TECHNOLOGIST</small>
                <strong>Muhammad Aizul Haziq</strong>
                <span>Melaka, Malaysia</span>
                <div className="founder-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="about-copy">
                <p className="about-lead">
                  Technology should solve a real problem, stay secure and grow
                  with the people who use it.
                </p>
                <p>
                  KASUZAZ TECHNOLOGY is an independent technology studio turning
                  practical ideas into structured digital systems. We bring web
                  engineering, system administration, networking, design,
                  cybersecurity and AI thinking into one focused delivery
                  process.
                </p>
                <div className="principle-grid">
                  <span>
                    <i>01</i> Integrity
                  </span>
                  <span>
                    <i>02</i> Security
                  </span>
                  <span>
                    <i>03</i> Innovation
                  </span>
                  <span>
                    <i>04</i> Clarity
                  </span>
                </div>
                <div className="about-actions">
                  <a
                    className="text-cta certificate-link"
                    href="#certificates"
                    onClick={() => openSection("certificates")}
                  >
                    View all certificates <span>↗</span>
                  </a>
                  <a
                    className="text-cta certificate-link"
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View resume <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="certificates" tabIndex={-1} className="hq-section">
          {" "}
          <div className="terminal-content certificates-content">
            <header className="section-intro">
              <p>04 / LEARNING &amp; RECOGNITION</p>
              <h2>Certificates</h2>
              <span>Highlights from my learning and work.</span>
            </header>
            <p className="certificates-note">
              All {certificates.length} certificates are available here. Select
              a preview to open the full document.
            </p>
            <div className="certificates-grid">
              {certificates.map((certificate) => (
                <article
                  className={`certificate-card${certificate.featured ? " is-featured" : ""}`}
                  key={certificate.id}
                >
                  <a
                    className="certificate-preview"
                    href={certificate.file}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${certificate.title}`}
                  >
                    <Image
                      src={certificate.preview}
                      alt=""
                      fill
                      sizes="(max-width: 520px) 85vw, (max-width: 820px) 42vw, 28vw"
                    />
                    <span>OPEN ↗</span>
                  </a>
                  <div className="certificate-card-info">
                    <p>
                      {certificate.featured
                        ? "FEATURED CERTIFICATE"
                        : certificate.issuer}
                    </p>
                    <h3>{certificate.title}</h3>
                    <a href={certificate.file} target="_blank" rel="noreferrer">
                      View full certificate <span>↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" tabIndex={-1} className="hq-section">
          {" "}
          <div className="terminal-content contact-content">
            <header className="section-intro">
              <p>05 / LET&apos;S CONNECT</p>
              <h2>Contact</h2>
              <span>Have a project in mind? Start a conversation.</span>
            </header>
            <div className="contact-layout">
              <div className="contact-phone">
                <div className="phone-speaker" />
                <div className="phone-time">
                  {clock}
                  <small>MYT · MELAKA</small>
                </div>
                <Image
                  src="/kasuzaz-technology-logo.png"
                  alt="KASUZAZ Technology"
                  width={70}
                  height={70}
                />
                <strong>
                  KASUZAZ
                  <br />
                  TECHNOLOGY
                </strong>
                <span>Secure. Build. Transform.</span>
                <a
                  className="phone-message"
                  href="https://wa.me/601124819812"
                  target="_blank"
                  rel="noreferrer"
                >
                  Message on WhatsApp <b>↗</b>
                </a>
              </div>
              <div className="contact-details">
                <p>DIRECT CONTACT</p>
                <a className="contact-link" href="mailto:aizul@kasuzaz.my">
                  <span>EMAIL</span>
                  <strong>aizul@kasuzaz.my</strong>
                  <i>↗</i>
                </a>
                <a className="contact-link" href="tel:+601124819812">
                  <span>PHONE</span>
                  <strong>+60 11-2481 9812</strong>
                  <i>↗</i>
                </a>
                <a
                  className="contact-link"
                  href="https://wa.me/601124819812"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>WHATSAPP</span>
                  <strong>Start a project chat</strong>
                  <i>↗</i>
                </a>
                <a
                  className="contact-link"
                  href="https://linktr.ee/kasuzaztechnology"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>LINKTREE</span>
                  <strong>More ways to connect</strong>
                  <i>↗</i>
                </a>
                <div className="contact-location">
                  <i /> MELAKA, MALAYSIA · REMOTE WORLDWIDE
                </div>
                <div className="social-links">
                  <a
                    href="https://github.com/KASUZAZ"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GITHUB ↗
                  </a>
                  <a
                    href="https://www.instagram.com/kasuzaz_"
                    target="_blank"
                    rel="noreferrer"
                  >
                    INSTAGRAM ↗
                  </a>
                  <a
                    href="https://www.tiktok.com/@kasuzaztech"
                    target="_blank"
                    rel="noreferrer"
                  >
                    TIKTOK ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
          <ProjectRequestForm />
        </section>
        <ProjectQuestions />
        <footer className="hq-footer">
          <Brand />
          <a href="#top">Back to top ↑</a>
          <a href="/privacy">Privacy</a>
          <a href="/admin">Admin</a>
        </footer>
      </div>
    </main>
  );
}
