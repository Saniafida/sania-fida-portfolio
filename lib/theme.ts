import { useSyncExternalStore } from "react";

/** Dark is the default; the choice is remembered per visitor. */
let dark = true;
const listeners = new Set<() => void>();
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

export function setDark(value: boolean) {
  dark = value;
  document.documentElement.dataset.mode = value ? "dark" : "light";
  try { localStorage.setItem("theme", value ? "dark" : "light"); } catch {}
  listeners.forEach((f) => f());
}
export function initTheme() {
  try { setDark(localStorage.getItem("theme") !== "light"); } catch { setDark(true); }
}
export const useDark = () => useSyncExternalStore(subscribe, () => dark, () => true);
