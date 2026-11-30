import { createElement, useEffect, useRef, type ReactNode, type RefObject } from 'react';

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function finePointer(): boolean {
  return window.matchMedia('(pointer: fine)').matches;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

let viewTransitionActive = false;

export function isViewTransitionActive() {
  return viewTransitionActive;
}

export function runViewTransition(update: () => void): Promise<void> {
  const start = (document as ViewTransitionDocument).startViewTransition;
  if (prefersReducedMotion() || typeof start !== 'function') {
    update();
    return Promise.resolve();
  }
  try {
    viewTransitionActive = true;
    return start.call(document, update).finished.catch(() => undefined).finally(() => {
      viewTransitionActive = false;
    });
  } catch {
    viewTransitionActive = false;
    update();
    return Promise.resolve();
  }
}

function withoutSmoothScroll(run: () => void) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  run();
  root.style.scrollBehavior = previous;
}

export function scrollToWork(workId: string) {
  const el = document.getElementById(`work-${workId}`);
  if (!el) return;
  const reduce = prefersReducedMotion();
  if (reduce) {
    withoutSmoothScroll(() => el.scrollIntoView({ behavior: 'auto', block: 'center' }));
    pulseElement(el);
    return;
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  let pulsed = false;
  const finish = () => {
    if (pulsed) return;
    pulsed = true;
    pulseElement(el);
  };
  window.addEventListener('scrollend', finish, { once: true });
  window.setTimeout(finish, 1600);
}

export function scrollPageTo(top: number) {
  withoutSmoothScroll(() => window.scrollTo(0, top));
}

export function scrollElementIntoCenter(el: HTMLElement) {
  withoutSmoothScroll(() => el.scrollIntoView({ behavior: 'auto', block: 'center' }));
}

export function pulseElement(el: HTMLElement) {
  el.classList.remove('work-highlight');
  void el.offsetWidth;
  el.classList.add('work-highlight');
  window.setTimeout(() => el.classList.remove('work-highlight'), 1800);
}

type Magnet = {
  el: HTMLElement;
  max: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
};

const magnets = new Set<Magnet>();
let magnetFrame = 0;
let magnetListening = false;

function pullToward(item: Magnet, clientX: number, clientY: number) {
  const rect = item.el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2 - item.x;
  const cy = rect.top + rect.height / 2 - item.y;
  const dx = clientX - cx;
  const dy = clientY - cy;
  const reachX = rect.width / 2 + 42;
  const reachY = rect.height / 2 + 32;
  const dist = Math.hypot(dx / reachX, dy / reachY);
  if (dist >= 1) return { x: 0, y: 0 };
  const len = Math.hypot(dx, dy) || 1;
  const mag = Math.min(item.max, (1 - dist) * item.max);
  return { x: (dx / len) * mag, y: (dy / len) * mag };
}

function paintMagnets() {
  let moving = false;
  magnets.forEach((item) => {
    const dx = item.tx - item.x;
    const dy = item.ty - item.y;
    if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
      item.x = item.tx;
      item.y = item.ty;
    } else {
      item.x += dx * 0.16;
      item.y += dy * 0.16;
      moving = true;
    }
    if (Math.abs(item.x) < 0.2 && Math.abs(item.y) < 0.2) item.el.style.transform = '';
    else item.el.style.transform = `translate3d(${item.x.toFixed(2)}px, ${item.y.toFixed(2)}px, 0)`;
  });
  magnetFrame = moving ? requestAnimationFrame(paintMagnets) : 0;
}

function onPointerMove(event: PointerEvent) {
  if (prefersReducedMotion() || !finePointer()) {
    releaseMagnets();
    return;
  }
  magnets.forEach((item) => {
    const next = pullToward(item, event.clientX, event.clientY);
    item.tx = next.x;
    item.ty = next.y;
  });
  if (!magnetFrame) magnetFrame = requestAnimationFrame(paintMagnets);
}

function releaseMagnets() {
  magnets.forEach((item) => {
    item.tx = 0;
    item.ty = 0;
  });
  if (!magnetFrame && magnets.size > 0) magnetFrame = requestAnimationFrame(paintMagnets);
}

function ensureMagnetListener() {
  if (magnetListening) return;
  magnetListening = true;
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('blur', releaseMagnets);
}

function stopMagnetListener() {
  if (!magnetListening || magnets.size > 0) return;
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('blur', releaseMagnets);
  magnetListening = false;
  if (magnetFrame) cancelAnimationFrame(magnetFrame);
  magnetFrame = 0;
}

export function useMagnetic(ref: RefObject<HTMLElement | null>, max = 8) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !finePointer()) return;
    const item: Magnet = { el, max, x: 0, y: 0, tx: 0, ty: 0 };
    magnets.add(item);
    ensureMagnetListener();
    return () => {
      magnets.delete(item);
      el.style.transform = '';
      stopMagnetListener();
    };
  }, [max, ref]);
}

export function Magnetic({
  max = 8,
  className,
  children,
}: {
  max?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useMagnetic(ref, max);
  return createElement('div', { ref, className }, children);
}
