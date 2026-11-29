export const ease = { out: [0.16, 1, 0.3, 1], inOut: [0.65, 0, 0.35, 1] } as const;
export const dur = { micro: 0.15, base: 0.35, enter: 0.7, hero: 0.9 } as const;
export const spring = { type: 'spring', stiffness: 260, damping: 30 } as const;
export const STAGGER = 0.06;
export const MAX_STAGGER_ITEMS = 8;