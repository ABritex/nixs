import { GRAPHICS } from "../constants/graphics";

export const TILT = [-3, 4, -2, 5, -4, 2];
export const tilt = (i: number) => TILT[i % TILT.length];

// each new piece wipes in from a different edge
export const WIPE = ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 100%)", "inset(0% 0% 100% 0%)", "inset(0% 100% 0% 0%)"];

export const ITEMS = GRAPHICS.filter((g) => g.group === "Featured Graphics");
