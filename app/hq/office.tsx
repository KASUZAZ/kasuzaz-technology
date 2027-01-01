"use client";
import Image from "next/image";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  ArrowUpRight,
  Box,
  CircleHelp,
  Compass,
  Expand,
  Hand,
  Map,
  Minimize,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
  Mouse,
  Move3d,
  Smartphone,
} from "lucide-react";
import { services } from "./services";
import { soundscape } from "./sound";
import type { Player, Settings, Target, Section } from "./types";
import type { Period, Weather } from "./city";
import { Brand, Navigation } from "./navigation";

function Tool({
  name,
  run,
  children,
}: {
  name: string;
  run: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="hq-tool"
      onClick={run}
      aria-label={name}
      title={name}
    >
      {children}
    </button>
  );
}
function Joystick({ move }: { move: (xy: [number, number]) => void }) {
  function clear(el: HTMLElement) {
    move([0, 0]);
    el.style.setProperty("--joy", "translate(0,0)");
  }
  return (
    <div
      className="hq-stick"
      aria-hidden="true"
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        if (!el.hasPointerCapture(e.pointerId)) return;
        const r = el.getBoundingClientRect(),
          x = e.clientX - r.x - r.width / 2,
          y = e.clientY - r.y - r.height / 2,
          m = Math.max(30, Math.hypot(x, y));
        move([x / m, y / m]);
        el.style.setProperty(
          "--joy",
          "translate(" + (30 * x) / m + "px," + (30 * y) / m + "px)",
        );
      }}
      onLostPointerCapture={(e) => clear(e.currentTarget)}
    >
      <i />
    </div>
  );
}
type Props = {
  clock: string;
  direct: boolean;
  zone: number | null;
  open: (section: Section | "top", zone?: number) => void;
  fallback: () => void;
};
export function Office({ clock, direct, zone, open, fallback }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<Player | null>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const audio = useRef<ReturnType<typeof soundscape> | null>(null);
  const [settings, setSettings] = useState<{
    period: Period;
    weather: Weather;
    quality: number;
  }>(() => ({
    period: "Sunset",
    weather: "Clear",
    quality: matchMedia("(pointer: coarse)").matches ? 1 : 2,
  }));
  const state = useRef<Settings>({
    period: "Sunset",
    weather: "Clear",
    explore: direct,
    paused: matchMedia("(prefers-reduced-motion: reduce)").matches,
    skip: direct,
    blocked: false,
    quality: matchMedia("(pointer: coarse)").matches ? 1 : 2,
    gyro: false,
    stick: [0, 0],
  });
  const [explore, setExplore] = useState(direct),
    [progress, setProgress] = useState(0),
    [panel, setPanel] = useState(""),
    [sound, setSound] = useState(false),
    [full, setFull] = useState(false),
    [note, setNote] = useState("");
  const [paused, setPaused] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    [gyro, setGyro] = useState(false);
  function enter() {
    if (location.hash !== "#office") history.pushState(null, "", "#office");
    state.current.explore = true;
    state.current.skip = true;
    setExplore(true);
    setProgress(100);
    canvas.current?.focus();
  }
  function close() {
    dialog.current?.close();
    setPanel("");
    state.current.blocked = false;
  }
  function show(name: string) {
    state.current.stick = [0, 0];
    state.current.blocked = true;
    setPanel(name);
    dialog.current?.showModal();
  }
  function activate(id: Target) {
    audio.current?.tap(true);
    if (id === "enter") {
      enter();
      return;
    }
    if (id === "zones") {
      show("Office zones");
      return;
    }
    if (typeof id === "number") open("solutions", id);
    else open(id);
  }
  useEffect(() => {
    const controller = new AbortController(),
      { signal } = controller;
    function failed() {
      if (!signal.aborted) fallback();
    }
    const element = canvas.current!;
    try {
      if (sessionStorage.getItem("hq-visited")) state.current.skip = true;
    } catch {}
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener(
      "change",
      (e) => {
        state.current.paused = e.matches;
        setPaused(e.matches);
      },
      { signal },
    );
    if (
      !element.getContext("webgl2", {
        antialias: state.current.quality >= 2,
        powerPreference: "high-performance",
      })
    ) {
      failed();
      return () => controller.abort();
    }
    function track(value: number) {
      if (value === 100) {
        try {
          sessionStorage.setItem("hq-visited", "yes");
        } catch {}
      }
      if (!signal.aborted) setProgress((p) => Math.max(value, p));
    }
    import("./scene")
      .then(async ({ mount }) => {
        if (signal.aborted) return;
        track(8);
        const player = await mount(
          element,
          state.current,
          activate,
          track,
          failed,
          signal,
        );
        if (!player || signal.aborted) return;
        engine.current = player;
        if (zone !== null) player.travel(zone);
      })
      .catch((error) => {
        if (!signal.aborted) {
          console.error("Office renderer", error);
          failed();
        }
      });
    document.addEventListener(
      "fullscreenchange",
      () => setFull(Boolean(document.fullscreenElement)),
      { signal },
    );
    window.addEventListener(
      "hashchange",
      () => {
        if (!location.hash && state.current.explore) {
          state.current.explore = false;
          setExplore(false);
          engine.current?.reset();
        }
      },
      { signal },
    );
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Escape" || state.current.blocked) return;
        if (state.current.explore) {
          state.current.explore = false;
          history.replaceState(null, "", location.pathname);
          setExplore(false);
          engine.current?.reset();
        } else open("top");
      },
      { signal },
    );
    return () => {
      controller.abort();
      audio.current?.dispose();
      audio.current = null;
      engine.current = null;
    };
    // The office is remounted when the visitor switches views. Input reads the live controller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setNote("Fullscreen is unavailable in this browser.");
    }
  }
  function toggleSound() {
    if (audio.current) {
      audio.current.dispose();
      audio.current = null;
      setSound(false);
      return;
    }
    try {
      audio.current = soundscape();
      audio.current.rain(state.current.weather === "Rain");
      audio.current.tap(true);
      setSound(true);
    } catch {
      setNote("Audio is unavailable in this browser.");
    }
  }
  async function toggleGyro() {
    if (state.current.gyro) {
      state.current.gyro = false;
      setGyro(false);
      return;
    }
    try {
      const device = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
        requestPermission?: () => Promise<string>;
      };
      if (
        device.requestPermission &&
        (await device.requestPermission()) !== "granted"
      )
        throw Error();
      state.current.gyro = true;
      setGyro(true);
    } catch {
      setNote("Motion access is unavailable. Drag to look around.");
    }
  }
  const actions = (
    <>
      <Tool name={sound ? "Sound Off" : "Sound On"} run={toggleSound}>
        {sound ? <Volume2 /> : <VolumeX />}
      </Tool>
      <Tool name="Controls" run={() => show("Controls")}>
        <CircleHelp />
      </Tool>
      <Tool name="Graphics Settings" run={() => show("Graphics Settings")}>
        <SlidersHorizontal />
      </Tool>
      <Tool name={full ? "Exit Fullscreen" : "Fullscreen"} run={fullscreen}>
        {full ? <Minimize /> : <Expand />}
      </Tool>
    </>
  );
  return (
    <div
      className={
        "hq-office" + (explore ? " exploring" : "") + (paused ? " paused" : "")
      }
    >
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label="KASUZAZ virtual headquarters. Drag to look around. Open Controls for keyboard shortcuts."
      />
      {services.map((s, i) => (
        <button
          key={s.no}
          className="hq-pin"
          data-pin={i}
          hidden
          title={s.title}
          aria-label={s.title}
          onClick={() => activate(i)}
        >
          {s.no}
          <span>{s.title}</span>
        </button>
      ))}
      <div className="hq-shade" />
      <header className="hq-bar">
        <Brand />
        <div className="hq-clock">
          <i />
          Melaka, Malaysia <b /> {clock} MYT
        </div>
        <div className="hq-tools">{actions}</div>
      </header>
      {progress < 100 ? (
        <div className="hq-boot">
          {progress < 96 && (
            <div className="hq-load">
              <Image
                width={94}
                height={94}
                src="/kasuzaz-logo.png"
                alt="KASUZAZ TECHNOLOGY"
              />
              <progress
                aria-label="Loading office"
                max={100}
                value={progress}
              />
              <span>Preparing office · {progress}%</span>
            </div>
          )}
          <button
            className="hq-btn"
            onClick={() => {
              state.current.skip = true;
              engine.current?.reset();
            }}
          >
            Skip Intro <ArrowUpRight />
          </button>
          <button className="hq-btn skip-web" onClick={() => open("top")}>
            View Website
          </button>
        </div>
      ) : !explore ? (
        <div className="hq-intro">
          <p className="hq-label">
            <i />
            Virtual Headquarters
          </p>
          <h1>
            <span className="sr-only">KASUZAZ TECHNOLOGY — </span>Secure. Build.
            <br />
            <em>Transform.</em>
          </h1>
          <div className="hq-actions">
            <button className="hq-btn primary" onClick={enter}>
              <Box />
              Explore Office
            </button>
            <button className="hq-btn" onClick={() => open("top")}>
              View Website <ArrowUpRight />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="hq-cross" />
          <div className="hq-walk">
            <button className="hq-btn" onClick={() => show("Office zones")}>
              <Map />
              Zones
            </button>
            <Tool name="Reset Camera" run={() => engine.current?.reset()}>
              <RotateCcw />
            </Tool>
            <Tool name="Interact" run={() => engine.current?.interact()}>
              <Hand />
            </Tool>
            <button
              className="hq-btn"
              title="Exit Immersive Mode"
              onClick={() => open("top")}
            >
              <Monitor />
              Standard View
            </button>
          </div>
          <Joystick move={(xy) => (state.current.stick = xy)} />
          <div className="hq-instructions">
            WASD · Move &nbsp; / &nbsp; Drag · Look &nbsp; / &nbsp; E · Interact
            &nbsp; / &nbsp; Esc · Exit
          </div>
        </>
      )}
      <Navigation dock open={open} />
      {!explore && progress === 100 && (
        <button className="hq-hint" onClick={() => show("Controls")}>
          <Mouse /> Drag to look around
        </button>
      )}
      <dialog
        ref={dialog}
        className="hq-dialog"
        aria-labelledby="hq-title"
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div>
          <div className="hq-dialog-title">
            <h2 id="hq-title">{panel}</h2>
            <Tool name="Close" run={close}>
              <X />
            </Tool>
          </div>
          {panel === "Office zones" ? (
            services.map((s, i) => (
              <button
                className="hq-row"
                key={s.no}
                onClick={() => {
                  close();
                  enter();
                  engine.current?.travel(i);
                }}
              >
                <b>{s.no}</b>
                {s.title}
                <Compass />
              </button>
            ))
          ) : panel === "Controls" ? (
            <>
              <p>
                <Move3d /> WASD or arrow keys to walk. Hold Shift to move
                faster. Drag or use I J K L to look. Scroll to zoom.
              </p>
              <p>
                <Smartphone /> Use the joystick to move, drag to look and pinch
                to zoom. Tap a numbered marker or the hand to interact.
              </p>
              <p>E to interact · R to reset · Esc to exit</p>
              <button className="hq-row" onClick={toggleGyro}>
                Gyroscope <b>{gyro ? "On" : "Off"}</b>
              </button>
              <button
                className="hq-btn primary"
                onClick={() => {
                  close();
                  enter();
                }}
              >
                Explore Office
              </button>
            </>
          ) : panel === "Graphics Settings" ? (
            <>
              <label>
                Graphics
                <select
                  value={settings.quality}
                  onChange={(e) => {
                    state.current.quality = Number(e.target.value);
                    setSettings({
                      ...settings,
                      quality: state.current.quality,
                    });
                  }}
                >
                  {["Low", "Medium", "High", "Ultra"].map((q, i) => (
                    <option key={q} value={i}>
                      {q}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Time of day
                <select
                  value={settings.period}
                  onChange={(e) => {
                    state.current.period = e.target.value as Period;
                    setSettings({ ...settings, period: state.current.period });
                  }}
                >
                  {["Morning", "Afternoon", "Sunset", "Night"].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label>
                Weather
                <select
                  value={settings.weather}
                  onChange={(e) => {
                    state.current.weather = e.target.value as Weather;
                    setSettings({
                      ...settings,
                      weather: state.current.weather,
                    });
                    audio.current?.rain(state.current.weather === "Rain");
                  }}
                >
                  {["Clear", "Overcast", "Rain"].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <button
                className="hq-row"
                onClick={() => {
                  state.current.paused = !paused;
                  setPaused(!paused);
                }}
              >
                {paused ? <Play /> : <Pause />}
                {paused ? "Resume motion" : "Pause motion"}
              </button>
              <button
                className="hq-row"
                onClick={() => {
                  close();
                  open("top");
                }}
              >
                <Monitor />
                Standard View
              </button>
            </>
          ) : null}
          {note && <p role="status">{note}</p>}
        </div>
      </dialog>
      {note && !panel && (
        <button className="hq-message" onClick={() => setNote("")}>
          {note} ×
        </button>
      )}
    </div>
  );
}
