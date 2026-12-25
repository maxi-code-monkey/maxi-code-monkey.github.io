// When each stage of the illustration starts, in seconds. The hero's headline highlights
// "idea" and "launch." on the same beats. The last animation has to end within 5 seconds:
// anything longer that starts by itself needs a pause control (WCAG 2.2.2).
export const STAGES = { Idea: 0.5, Design: 1.5, Build: 2.7, Launch: 4 };

// Its shapes, in the units of its 420 × 292 view box.
export const WINDOW = { x: 4, y: 4, width: 412, height: 284, rx: 12 };
export const TITLE_BAR_DOTS = [22, 38, 54];
export const CIRCLE = { cx: 322, cy: 114, r: 46 };

// The page inside the window: wireframed in Design, filled in Build.
export const BLOCKS = [
  { x: 28, y: 62, width: 150, height: 18, fill: 'light' },
  { x: 28, y: 90, width: 178, height: 8, fill: 'muted' },
  { x: 28, y: 106, width: 140, height: 8, fill: 'muted' },
  { x: 28, y: 134, width: 92, height: 30, fill: 'accent' },
  { x: 28, y: 196, width: 108, height: 72, fill: 'muted' },
  { x: 156, y: 196, width: 108, height: 72, fill: 'light' },
  { x: 284, y: 196, width: 108, height: 72, fill: 'accent' },
];
