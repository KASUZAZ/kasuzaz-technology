"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Box, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import {
  NavLinks,
  Header,
  Stage,
  Visual,
  Intro,
  Arrows,
  Certificates,
  zones,
} from "./corporate/showcase";
import "./corporate/corporate.css";
import {
  TechnologyExperience,
  ProjectQuestions,
} from "./technology-experience";
import { Office } from "./hq/office";
import { services } from "./hq/services";
import { Brand, sections } from "./hq/navigation";
import type { Section } from "./hq/types";
import "./hq/hq.css";
type ProjectFilter = "all" | "platforms" | "security" | "systems";
type WallFrame = { position: [number, number]; size: [number, number] };
export type CertificateItem = {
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
  },
  {
    code: "02",
    title: "Systems & automation",
    subtitle: "Custom software · integrations · AI",
    copy: "Practical tools and connected workflows shaped around how your team already works.",
  },
  {
    code: "03",
    title: "Infrastructure",
    subtitle: "Cloud · servers · deployment",
    copy: "A considered technical foundation with deployment, monitoring and recovery in view.",
  },
  {
    code: "04",
    title: "Security",
    subtitle: "Hardening · access · assessment",
    copy: "Security built into system decisions, access design and authorised reviews.",
  },
  {
    code: "05",
    title: "Ongoing support",
    subtitle: "Maintenance · guidance · growth",
    copy: "Direct technical support to keep your digital tools useful after launch.",
  },
];

export function ImmersivePortfolio() {
  const [mode, setMode] = useState<"standard" | "welcome" | "office">(
    "standard",
  );
  // Keep the corporate page out of the first paint until the original hash
  // handler has chosen the welcome screen, office or a direct section link.
  const [pending, setPending] = useState(true);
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
    const init = requestAnimationFrame(() => {
      sync();
      setPending(false);
    });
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
      .querySelectorAll(
        ".kt-site .kt-intro,.kt-site .kt-copy,.kt-site .scroll-reveal",
      )
      .forEach((el) => observer.observe(el));
    function key(e: KeyboardEvent) {
      if (e.defaultPrevented || document.querySelector(".kt-site dialog[open]"))
        return;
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
        ((location.hash === "#experience" &&
          !document.activeElement?.closest("section:not(#experience)")) ||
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
        className="kt-site"
        data-pending={pending}
        id="top"
        hidden={mode !== "standard"}
        tabIndex={-1}
        onClick={(e) => {
          const a = (e.target as Element).closest<HTMLAnchorElement>(
            'a[href^="#"]',
          );
          if (
            !a ||
            e.defaultPrevented ||
            e.ctrlKey ||
            e.metaKey ||
            e.shiftKey ||
            e.altKey
          )
            return;
          const target = document.getElementById(a.hash.slice(1));
          if (!target) return;
          e.preventDefault();
          if (location.hash !== a.hash) history.pushState(null, "", a.hash);
          setFocus(null);
          target.focus({ preventScroll: true });
          target.scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          });
        }}
      >
        <a href="#about" className="skip-link">
          Skip to content
        </a>
        <Header enter={() => enter()} active={mode === "standard"} />
        {mode === "standard" && !failed && <Stage />}
        <h1 className="sr-only">
          KASUZAZ TECHNOLOGY — Secure. Build. Transform.
        </h1>
        {failed && (
          <p className="kt-alert" role="status">
            3D is unavailable or running slowly. You&apos;re in Standard View.
          </p>
        )}
        <section id="about" tabIndex={-1} className="hq-section">
          <div className="terminal-content about-content">
            <header className="section-intro">
              <p>01 / THE STUDIO</p>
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
                  <a className="text-cta certificate-link" href="#certificates">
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
        <Certificates items={certificates} />
        <section id="projects" tabIndex={-1} className="kt-section">
          <Intro label="03 / Selected work" title="Projects">
            Ideas made useful.
          </Intro>
          <div className="kt-tabs" aria-label="Filter projects">
            {(
              ["all", "platforms", "security", "systems"] as ProjectFilter[]
            ).map((item) => {
              const matches = projects.filter(
                (p) => item === "all" || item === p.category,
              );
              return (
                <button
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => {
                    setFilter(item);
                    if (matches[0]) setActiveProject(matches[0].id);
                  }}
                >
                  {item}{" "}
                  <small>{String(matches.length).padStart(2, "0")}</small>
                </button>
              );
            })}
          </div>
          {!filteredProjects.length ? (
            <p role="status">No projects in this category.</p>
          ) : (
            <>
              <div className="kt-split kt-project">
                <Visual
                  name="portfolio"
                  src={
                    "/corporate/" +
                    selectedProject.image
                      .split("/")
                      .pop()
                      ?.replace(".png", ".jpg")
                  }
                  selection={projects.indexOf(selectedProject)}
                />
                <article className="kt-copy is-visible" aria-live="polite">
                  <p className="kt-meta">
                    Kasuzaz / Project 0{projects.indexOf(selectedProject) + 1} ·{" "}
                    {selectedProject.status}
                  </p>
                  <h3>{selectedProject.name}</h3>
                  <small>{selectedProject.type}</small>
                  <p>{selectedProject.description}</p>
                  <div className="kt-row">
                    <a
                      className="kt-link"
                      href={selectedProject.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit website <ArrowUpRight />
                    </a>
                    <a className="kt-link" href="#contact">
                      Discuss a similar project <ArrowUpRight />
                    </a>
                  </div>
                  <Arrows
                    label="project"
                    count={filteredProjects.length}
                    index={filteredProjects.indexOf(selectedProject)}
                    select={(i) => setActiveProject(filteredProjects[i].id)}
                  />
                </article>
              </div>
              <div
                className="kt-projects"
                aria-label="Selected Kasuzaz projects"
              >
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    aria-pressed={p === selectedProject}
                    onClick={(e) => {
                      setActiveProject(p.id);
                      const detail = e.currentTarget
                        .closest("section")
                        ?.querySelector(".kt-project");
                      if (detail && detail.getBoundingClientRect().top < 80)
                        detail.scrollIntoView({
                          block: "center",
                          behavior: matchMedia(
                            "(prefers-reduced-motion: reduce)",
                          ).matches
                            ? "instant"
                            : "smooth",
                        });
                    }}
                  >
                    <Image src={p.logo} alt="" width={36} height={36} />
                    <span>
                      {p.name}
                      <small>{p.type}</small>
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
        <section id="experience" tabIndex={-1} className="kt-section">
          <Intro title="Experience" label="04 / Capabilities">
            One connected technology partner.
          </Intro>
          <div className="kt-tabs">
            {capabilities.map((c, i) => (
              <button
                key={c.code}
                aria-pressed={activeCapability === i}
                onClick={() => setActiveCapability(i)}
              >
                {c.code} {c.title}
              </button>
            ))}
          </div>
          <div className="kt-split">
            <Visual name={zones[[0, 5, 4, 3, 6][activeCapability]]} />
            <article className="kt-copy" aria-live="polite">
              <span className="kt-meta">
                Capability / {capability.code} / Kasuzaz Technology
              </span>
              <h3>{capability.title}</h3>
              <small>{capability.subtitle}</small>
              <p>{capability.copy}</p>
              <a className="kt-link" href="#contact">
                Talk about your needs <ArrowUpRight />
              </a>
              <Arrows
                label="capability"
                index={activeCapability}
                count={capabilities.length}
                select={setActiveCapability}
              />
            </article>
          </div>
        </section>
        <section className="kt-section" id="solutions" tabIndex={-1}>
          <Intro title="Solutions" label="05 / Virtual Headquarters" />
          <nav className="kt-index" aria-label="Solution zones">
            {services.map((s) => (
              <a key={s.no} href={"#solution-" + s.no}>
                {s.no} {s.title}
              </a>
            ))}
          </nav>
          {services.map((s, i) => (
            <article
              key={s.no}
              className="kt-split kt-zone"
              id={"solution-" + s.no}
              data-focus={focus === i}
              tabIndex={-1}
            >
              <Visual name={zones[i]} />
              <div className="kt-copy">
                <span className="kt-meta">Zone {s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <small>{s.tags.join(" · ")}</small>
                <div className="kt-row">
                  <button
                    className="kt-btn kt-outline"
                    onClick={() => enter(i)}
                  >
                    <Box />
                    Visit zone
                  </button>
                  <a className="kt-link" href="#contact">
                    Contact <ArrowUpRight />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
        <TechnologyExperience />
        <section id="contact" tabIndex={-1} className="kt-section">
          <Intro title="Contact" label="07 / Let’s connect">
            Have a project in mind? Start a conversation.
          </Intro>
          <div className="kt-split">
            <Visual name="globe" />
            <div className="kt-copy">
              <span className="kt-meta">Direct contact · {clock} MYT</span>
              <h3>KASUZAZ TECHNOLOGY</h3>
              <p>Secure. Build. Transform.</p>
              <div className="kt-row">
                <a
                  className="kt-btn"
                  href="https://wa.me/601124819812"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle />
                  Message on WhatsApp
                </a>
                <a className="kt-btn kt-outline" href="mailto:aizul@kasuzaz.my">
                  <Mail />
                  Email
                </a>
              </div>
              <div className="kt-address">
                <a href="mailto:aizul@kasuzaz.my">aizul@kasuzaz.my</a>
                <a href="tel:+601124819812">+60 11-2481 9812</a>
                <a href="https://kasuzaz.my/">kasuzaz.my</a>
                <a
                  href="https://wa.me/601124819812"
                  target="_blank"
                  rel="noreferrer"
                >
                  Start a project chat ↗
                </a>
                <a
                  href="https://linktr.ee/kasuzaztechnology"
                  target="_blank"
                  rel="noreferrer"
                >
                  Linktree · More ways to connect ↗
                </a>
              </div>
              <small>Melaka, Malaysia · Remote worldwide</small>
              <Social />
            </div>
          </div>
        </section>
        <ProjectQuestions />
        <footer className="kt-end">
          <div>
            <Brand />
            <nav aria-label="Footer">
              <NavLinks />
              <button onClick={() => enter()}>Explore Office</button>
            </nav>
            <div className="kt-row">
              <a href="#contact">
                Start a project <ArrowUpRight />
              </a>
              <a href="mailto:aizul@kasuzaz.my">aizul@kasuzaz.my</a>
              <a href="tel:+601124819812">+60 11-2481 9812</a>
              <a href="https://wa.me/601124819812">WhatsApp</a>
              <Social />
            </div>
            <div className="kt-row">
              <span>© {new Date().getFullYear()} KASUZAZ TECHNOLOGY</span>
              <a href="/privacy">Privacy</a>
              <a href="/admin">Admin</a>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
function Social() {
  return (
    <div className="kt-social">
      <a href="https://github.com/KASUZAZ" target="_blank" rel="noreferrer">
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
  );
}
