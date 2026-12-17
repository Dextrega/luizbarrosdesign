import type { SVGProps } from "react";

/** Lucide paths (the DS uses Lucide behind @omn1/icons). */
const base = (p: SVGProps<SVGSVGElement>) => ({
  width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.5, strokeLinecap: "square" as const, strokeLinejoin: "miter" as const, "aria-hidden": true, ...p,
});
export const ArrowUpRight = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>);
export const Plus = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="M5 12h14" /><path d="M12 5v14" /></svg>);
export const Minus = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="M5 12h14" /></svg>);
export const CheckCheck = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="M18 6 7 17l-5-5" /><path d="m22 10-7.5 7.5L13 16" /></svg>);
export const ChevronDown = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="m6 9 6 6 6-6" /></svg>);
export const ChevronUp = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="m18 15-6-6-6 6" /></svg>);
export const XCircle = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>);
export const CheckCircle = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>);
export const AlertCircle = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>);
export const XMark = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>);
export const Check = (p: SVGProps<SVGSVGElement>) => (<svg {...base(p)}><path d="M20 6 9 17l-5-5" /></svg>);
