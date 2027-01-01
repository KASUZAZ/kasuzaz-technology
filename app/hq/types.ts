import type { Period, Weather } from "./city";
import type { Point } from "./plan";
export type Section =
  | "projects"
  | "experience"
  | "about"
  | "certificates"
  | "contact"
  | "solutions"
  | "technology";
export type Target = Section | number | "enter" | "zones";
export type Settings = {
  paused: boolean;
  blocked: boolean;
  explore: boolean;
  skip: boolean;
  quality: number;
  period: Period;
  weather: Weather;
  gyro: boolean;
  stick: Point;
};
export type Player = {
  dispose: () => void;
  reset: () => void;
  travel: (id: number) => void;
  interact: () => void;
};
