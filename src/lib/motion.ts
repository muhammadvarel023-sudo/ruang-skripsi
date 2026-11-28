/**
 * Consistent Apple-style motion curves and physics for TelisikRiset.
 * Smooth deceleration and critically damped bubble springs with zero overshoot.
 */
export const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export const APPLE_EXIT_EASE = [0.7, 0, 0.84, 0] as const;

export const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 32,
  mass: 0.9,
};

export const APPLE_BUBBLE_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 30,
  mass: 0.85,
};

export const APPLE_TRANSITION = {
  duration: 0.44,
  ease: APPLE_EASE,
};

export const APPLE_FAST_TRANSITION = {
  duration: 0.24,
  ease: APPLE_EASE,
};

export const APPLE_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;
