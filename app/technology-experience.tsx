"use client";

import { useState } from "react";

import { Intro, Visual } from "./corporate/showcase";
import {
  Globe,
  LayoutDashboard,
  PanelsTopLeft,
  BrainCircuit,
  Workflow,
  Cable,
  Cloud,
  Database,
  Activity,
  KeyRound,
  Shield,
  ScanEye,
  ArrowUpRight,
} from "lucide-react";

const layers = [
  {
    name: "Experience",
    code: "01 / INTERFACE",
    title: "Where people meet possibility.",
    copy: "Fast websites, intuitive portals and purposeful interfaces. Every interaction connects your audience to the things they need.",
    nodes: ["Web platform", "Customer portal", "Design system"],
    detail: "Responsive interfaces · Accessible journeys · Clear content",
  },
  {
    name: "Intelligence",
    code: "02 / AUTOMATION",
    title: "Less repetition. More momentum.",
    copy: "Connect business tools, organise information and introduce practical AI assistance where it can make everyday work easier.",
    nodes: ["AI assistant", "Workflow engine", "API integration"],
    detail: "Human oversight · Connected workflows · Useful insights",
  },
  {
    name: "Infrastructure",
    code: "03 / FOUNDATION",
    title: "A stronger foundation for what comes next.",
    copy: "Bring applications, servers and data together with a considered deployment plan, monitoring and recovery built into the conversation.",
    nodes: ["Cloud hosting", "Data services", "Observability"],
    detail: "Deployment planning · Backup strategy · System visibility",
  },
  {
    name: "Security",
    code: "04 / PROTECTION",
    title: "Trust belongs in every layer.",
    copy: "Consider access, configuration and protection from the beginning. Security is part of how we design and build your system.",
    nodes: ["Access control", "System hardening", "Security review"],
    detail: "Least privilege · Authorised assessment · Secure configuration",
  },
];

const icons = [
  Globe,
  LayoutDashboard,
  PanelsTopLeft,
  BrainCircuit,
  Workflow,
  Cable,
  Cloud,
  Database,
  Activity,
  KeyRound,
  Shield,
  ScanEye,
];
const principles = [
  [
    "speed",
    "Performance",
    "Built to move.",
    "Thoughtful interfaces, efficient code and responsive experiences across devices.",
  ],
  [
    "resilience",
    "Resilience",
    "Ready for change.",
    "Maintainable systems, documented decisions and room for your next stage of growth.",
  ],
  [
    "partners",
    "Partnership",
    "People behind the code.",
    "A direct technical partner, clear project scope and practical conversations from day one.",
  ],
] as const;

export function TechnologyExperience() {
  const [active, select] = useState(-1);
  const [node, choose] = useState(0);
  const layer = layers[Math.max(0, active)];
  const group = layers[Math.floor(node / 3)];
  return (
    <section className="kt-section" id="technology" tabIndex={-1}>
      <Intro title="Technology" label="06 / The connected ecosystem">
        Explore how we connect experience, intelligence, infrastructure and
        security around your business. Select a layer to see the architecture.
      </Intro>
      <div className="kt-split">
        <Visual name="network" selection={node}>
          {layers
            .flatMap((layer) => layer.nodes)
            .map((name, i) => {
              const Icon = icons[i];
              return (
                <button
                  className="kt-node"
                  key={name}
                  aria-label={name}
                  aria-pressed={i === node}
                  onClick={() => choose(i)}
                >
                  <Icon />
                </button>
              );
            })}
        </Visual>
        <div className="kt-copy">
          <h3>
            Different layers.
            <br />
            One powerful whole.
          </h3>
          <div className="kt-nodes">
            {layers.map((item, i) => (
              <div key={item.name}>
                <p className="kt-meta">{item.name}</p>
                {item.nodes.map((name, j) => (
                  <button
                    key={name}
                    aria-pressed={node === 3 * i + j}
                    onClick={() => choose(3 * i + j)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <p aria-live="polite">
            <strong>{group.nodes[node % 3]}</strong> · {group.detail}
          </p>
        </div>
      </div>
      <div className="kt-architecture">
        <p className="kt-meta">KASUZAZ / System architecture</p>
        <h3>Interactive explorer</h3>
        <div className="kt-tabs" aria-label="Technology layers">
          <button aria-pressed={active === -1} onClick={() => select(-1)}>
            Overview
          </button>
          {layers.map((l, i) => (
            <button
              key={l.name}
              aria-pressed={i === active}
              aria-controls="layer-content"
              onClick={() => select(i)}
            >
              0{i + 1} {l.name}
            </button>
          ))}
        </div>
        <div className="kt-split">
          <div>
            <Visual name="architecture" selection={active} />
            <small>Illustrative system architecture · Not live telemetry</small>
          </div>
          <div className="kt-copy" id="layer-content" aria-live="polite">
            {active === -1 ? (
              <div className="kt-layer-list">
                {layers.map((l, i) => (
                  <button key={l.name} onClick={() => select(i)}>
                    {l.name}
                    <ArrowUpRight />
                    <small>{l.nodes.join(" · ")}</small>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <span className="kt-meta">{layer.code}</span>
                <h3>{layer.title}</h3>
                <p>{layer.copy}</p>
                <small>{layer.nodes.join(" · ")}</small>
                <p>{layer.detail}</p>
              </>
            )}
            <a className="kt-link" href="#contact">
              Build your connected system <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
      <div className="kt-notes">
        {principles.map(([name, label, title, copy], i) => (
          <article key={name}>
            <Visual name={name} />
            <span className="kt-meta">
              0{i + 1} / {label}
            </span>
            <h3>{title}</h3>
            <p>{copy}</p>
            {i === 1 && <small>BUILD → EVOLVE → SCALE</small>}
            {i === 2 && (
              <a className="kt-link" href="#contact">
                Let’s talk about your idea <ArrowUpRight />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectQuestions() {
  return (
    <section className="questions-section">
      <div className="scroll-reveal">
        <p className="section-kicker">Before we build</p>
        <h2>
          Big ideas.
          <br />
          Clear answers.
        </h2>
        <p>Good technology starts with a good conversation.</p>
      </div>
      <div className="questions-list scroll-reveal">
        {[
          [
            "Where do we start?",
            "Tell us what your organisation does, what is getting in the way and what you would like to achieve. We can then discuss a practical scope, the right technology and the next steps.",
          ],
          [
            "Can you improve an existing website or system?",
            "Yes. We can begin by reviewing the current experience and technical setup, then discuss focused improvements or a rebuild depending on your requirements.",
          ],
          [
            "Do you work with clients outside Melaka?",
            "Yes. KASUZAZ TECHNOLOGY is based in Melaka, Malaysia, and is available for remote projects. Communication and delivery arrangements are agreed at the start.",
          ],
          [
            "How are timelines and costs decided?",
            "They depend on the scope, content, integrations and technical complexity. These are discussed during discovery so expectations and responsibilities are clear before work begins.",
          ],
          [
            "What happens after launch?",
            "We discuss handover, maintenance, support and future improvements as part of the project scope. The exact arrangements depend on what your organisation needs.",
          ],
        ].map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
