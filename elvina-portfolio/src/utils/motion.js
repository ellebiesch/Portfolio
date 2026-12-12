// Shared checks for the interaction layer. Everything decorative bails out
// for reduced-motion users, and pointer-driven effects only run where there
// is a real mouse (no tilt or magnetic pull on touch screens).

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function hasFinePointer() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

export function canAnimatePointer() {
  return hasFinePointer() && !prefersReducedMotion();
}
