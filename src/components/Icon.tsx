import type { SVGProps } from "react";

type IconName = "arrow-up-right" | "arrow-right" | "arrow-up" | "download" | "mail" | "github" | "linkedin" | "menu" | "close" | "spark";

type Props = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, ...props }: Props) {
  const common = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
    ...props,
  };

  switch (name) {
    case "arrow-up-right":
      return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>;
    case "arrow-right":
      return <svg {...common}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
    case "arrow-up":
      return <svg {...common}><path d="M12 19V5m-6 6 6-6 6 6" /></svg>;
    case "download":
      return <svg {...common}><path d="M12 3v12m-5-5 5 5 5-5M5 17v3h14v-3" /></svg>;
    case "mail":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
    case "github":
      return <svg {...common} fill="currentColor" stroke="none"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.64c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1 1.87-.7 2.31-1.18a3.97 3.97 0 0 1 1.18-2.5c-2.47-.28-5.07-1.24-5.07-5.49 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.42.1-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.22 2.67.11 2.95.72.78 1.15 1.77 1.15 2.98 0 4.26-2.61 5.2-5.1 5.48.4.35.76 1.02.76 2.05v3.18c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" /></svg>;
    case "linkedin":
      return <svg {...common} fill="currentColor" stroke="none"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.85 0 1.55-.68 1.55-1.52V3.52c0-.84-.7-1.52-1.55-1.52ZM7.93 18.37H4.98V9.44h2.95v8.93ZM6.45 8.22a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42Zm12 10.15h-2.94v-4.34c0-1.03-.02-2.36-1.44-2.36-1.45 0-1.67 1.13-1.67 2.29v4.41H9.46V9.44h2.82v1.22h.04c.39-.7 1.35-1.44 2.78-1.44 2.97 0 3.52 1.95 3.52 4.49v4.66Z" /></svg>;
    case "menu":
      return <svg {...common}><path d="M4 8h16M4 16h16" /></svg>;
    case "close":
      return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case "spark":
      return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>;
  }
}
