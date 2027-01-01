import type Lenis from "lenis";
export const scroller: { lenis: Lenis | null } = { lenis: null };
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scroller.lenis) scroller.lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView();
}
