"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Menu,
  X,
  Maximize2,
} from "lucide-react";
import { Brand } from "../hq/navigation";
import type { Section } from "../hq/types";
import type { CertificateItem } from "../immersive-portfolio";

export const zones = [
  "web",
  "systems",
  "design",
  "security",
  "cloud",
  "ai",
  "support",
] as const;
export type SceneName =
  | (typeof zones)[number]
  | "core"
  | "portfolio"
  | "architecture"
  | "speed"
  | "resilience"
  | "partners"
  | "emblem"
  | "network"
  | "globe";
// The office dock has its own order and labels.
const corporateLinks = [
  ["about", "Company"],
  ["certificates", "Certificates"],
  ["projects", "Our Work"],
  ["experience", "Experience"],
  ["solutions", "Solutions"],
  ["technology", "Technology"],
  ["contact", "Contact"],
] as const satisfies ReadonlyArray<readonly [Section, string]>;

export function NavLinks({ close }: { close?: () => void }) {
  return corporateLinks.map(([id, label]) => (
    <a key={id} onClick={close} href={"#" + id}>
      {label}
    </a>
  ));
}

export function Header({
  enter,
  active,
}: {
  enter: () => void;
  active: boolean;
}) {
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!active) return;
    const bar = header.current!;
    const links = Array.from(bar.querySelectorAll<HTMLAnchorElement>("nav a"));
    const targets = links.map((a) => document.getElementById(a.hash.slice(1))!);
    const update = () => {
      bar.style.setProperty(
        "--read",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      targets.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= innerHeight * 0.38 && rect.bottom > innerHeight * 0.38)
          links[i].setAttribute("aria-current", "location");
        else links[i].removeAttribute("aria-current");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [active]);
  return (
    <header
      className="kt-bar"
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          e.stopPropagation();
          setMenu(false);
          toggle.current?.focus();
        }
      }}
    >
      <Brand />
      <button
        className="kt-toggle"
        ref={toggle}
        aria-controls="kt-links"
        aria-expanded={menu}
        aria-label="Menu"
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
      <nav id="kt-links" aria-label="Sections" data-open={menu}>
        <NavLinks close={() => setMenu(false)} />
      </nav>
      <button
        className="kt-office"
        onClick={() => {
          setMenu(false);
          enter();
        }}
      >
        <Box /> Explore Office
      </button>
    </header>
  );
}

// One disposable WebGL context for Standard View only. The root URL and #office
// launch the existing Office before any of the corporate models are imported.
export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let stop: (() => void) | undefined,
      cancelled = false;
    const frame = requestAnimationFrame(() => {
      if (!location.hash || location.hash === "#office") return;
      import("./renderer")
        .then(({ mount }) => {
          if (!cancelled) stop = mount(canvas);
        })
        .catch(() => {
          canvas.hidden = true;
        });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      stop?.();
    };
  }, []);
  return <canvas className="kt-canvas" ref={ref} aria-hidden="true" />;
}

export function Visual({
  name,
  src,
  selection = -1,
  children,
}: {
  name: SceneName;
  src?: string;
  selection?: number;
  children?: ReactNode;
}) {
  return (
    <div
      className="kt-visual"
      data-scene={name}
      data-src={src}
      data-selection={selection}
    >
      <div className="kt-poster" aria-hidden="true">
        <Image
          src={src || "/corporate/" + name + ".webp"}
          fill
          unoptimized
          loading="lazy"
          alt=""
        />
      </div>
      {children}
    </div>
  );
}

export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="kt-intro">
      <div>
        <p className="kt-meta">{label}</p>
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </header>
  );
}

export function Arrows({
  label,
  index,
  count,
  select,
}: {
  label: string;
  index: number;
  count: number;
  select: (i: number) => void;
}) {
  return (
    <div className="kt-controls">
      <button
        disabled={count < 2}
        aria-label={"Previous " + label}
        onClick={() => select((index + count - 1) % count)}
      >
        <ArrowLeft />
      </button>
      <span>
        {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
      </span>
      <button
        disabled={count < 2}
        aria-label={"Next " + label}
        onClick={() => select((index + 1) % count)}
      >
        <ArrowRight />
      </button>
    </div>
  );
}

export function Certificates({ items }: { items: CertificateItem[] }) {
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState(false);
  const item = items[index];
  const controls = (
    <Arrows
      label="certificate"
      index={index}
      count={items.length}
      select={select}
    />
  );
  return (
    <section id="certificates" tabIndex={-1} className="kt-section">
      <Intro label="02 / Learning & recognition" title="Certificates">
        Highlights from my learning and work.
      </Intro>
      <div
        className="kt-carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.stopPropagation();
            select(
              (index + items.length + (e.key === "ArrowRight" ? 1 : -1)) %
                items.length,
            );
          }
        }}
      >
        <div className="kt-frames">
          {items.map((c, i) => {
            const offset =
              ((i - index + items.length + items.length / 2) % items.length) -
              items.length / 2;
            return (
              <button
                key={c.id}
                data-offset={offset}
                tabIndex={offset === 0 ? 0 : -1}
                aria-hidden={Math.abs(offset) > 1}
                disabled={Math.abs(offset) > 1}
                aria-label={(offset ? "Select " : "Preview ") + c.title}
                onClick={() => {
                  if (offset) select(i);
                  else {
                    setPreview(true);
                    dialog.current?.showModal();
                  }
                }}
              >
                {Math.abs(offset) <= 2 && (
                  <Image
                    src={c.preview}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 78vw, 480px"
                  />
                )}
                {!offset && <Maximize2 />}
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="kt-caption">
          <p className="kt-meta">
            {item.featured ? "Featured certificate · " : ""}
            {item.issuer}
          </p>
          <h3>{item.title}</h3>
          <a
            className="kt-link"
            href={item.file}
            target="_blank"
            rel="noreferrer"
          >
            View full certificate <ArrowUpRight />
          </a>
        </div>
        {controls}
        <details>
          <summary>
            All {items.length} certificates are available here. Select a preview
            to open the full document.
          </summary>
          {items.map((c) => (
            <a key={c.id} href={c.file} target="_blank" rel="noreferrer">
              {c.title} · {c.issuer} <ArrowUpRight />
            </a>
          ))}
        </details>
        <dialog
          ref={dialog}
          onClose={() => setPreview(false)}
          aria-label="Certificate preview"
          onKeyDown={(e) => e.stopPropagation()}
        >
          {preview && (
            <div className="kt-viewer">
              <div className="kt-row">
                {controls}
                <a
                  className="kt-link"
                  href={item.file}
                  target="_blank"
                  rel="noreferrer"
                >
                  Original <ArrowUpRight />
                </a>
                <button
                  onClick={() => dialog.current?.close()}
                  aria-label="Close preview"
                >
                  <X />
                </button>
              </div>
              <h3>{item.title}</h3>
              {item.file.endsWith(".pdf") ? (
                <object
                  type="application/pdf"
                  data={item.file}
                  key={item.file}
                  aria-label={item.title}
                >
                  <Image src={item.preview} alt={item.title} fill unoptimized />
                </object>
              ) : (
                <div>
                  <Image src={item.file} alt={item.title} fill unoptimized />
                </div>
              )}
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
