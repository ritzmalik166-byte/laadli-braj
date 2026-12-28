type P = { size?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const Chevron = ({ size = 18 }: P) => <svg {...base(size)}><path d="m6 9 6 6 6-6" /></svg>;
export const Check = ({ size = 16 }: P) => <svg {...base(size)}><path d="m5 12 5 5 9-10" /></svg>;
export const Close = ({ size = 20 }: P) => <svg {...base(size)}><path d="M6 6l12 12M18 6 6 18" /></svg>;
