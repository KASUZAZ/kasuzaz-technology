import Image from "next/image";
import { useState } from "react";
import {
  Boxes,
  Layers3,
  BriefcaseBusiness,
  UserRound,
  Award,
  Mail,
  Menu,
  X,
  Cpu,
} from "lucide-react";
import type { Section } from "./types";
export const sections = [
  ["solutions", "Solutions", Boxes],
  ["projects", "Projects", BriefcaseBusiness],
  ["experience", "Experience", Layers3],
  ["about", "About", UserRound],
  ["certificates", "Certificates", Award],
  ["contact", "Contact", Mail],
  ["technology", "Technology", Cpu],
] as const;
export function Brand() {
  return (
    <a className="hq-brand" href="#top" aria-label="KASUZAZ Technology home">
      <Image
        width={48}
        height={48}
        src="/kasuzaz-technology-logo.png"
        alt=""
        priority
      />
      <span>
        KASUZAZ<small>TECHNOLOGY</small>
      </span>
    </a>
  );
}
export function Navigation({
  dock = false,
  open,
}: {
  dock?: boolean;
  open: (section: Section) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <nav className={dock ? "hq-dock" : "hq-links"} aria-label="Sections">
      {!dock && (
        <button
          className="hq-menu"
          aria-label="Menu"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
      )}
      <div className={expanded ? "expanded" : ""}>
        {sections.slice(0, dock ? 6 : 7).map(([id, label, Icon]) => (
          <a
            href={"#" + id}
            key={id}
            onClick={(e) => {
              e.preventDefault();
              setExpanded(false);
              open(id);
            }}
          >
            <Icon />
            {!dock && id === "projects"
              ? "Our Work"
              : !dock && id === "about"
                ? "Company"
                : label}
          </a>
        ))}
      </div>
    </nav>
  );
}
