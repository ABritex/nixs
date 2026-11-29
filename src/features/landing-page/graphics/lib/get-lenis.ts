type LenisLike = { scrollTo: (y: number, o?: { duration?: number }) => void; stop: () => void; start: () => void };

export const getLenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;
