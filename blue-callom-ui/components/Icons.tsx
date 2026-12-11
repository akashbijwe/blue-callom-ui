import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round",
} as const;

type P = SVGProps<SVGSVGElement>;
export const Share = (p: P) => <svg {...base} {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>;
export const Help = (p: P) => <svg {...base} {...p}><circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6M12 17h.01"/></svg>;
export const Home = (p: P) => <svg {...base} {...p}><path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>;
export const Logout = (p: P) => <svg {...base} {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>;
export const Settings = (p: P) => <svg {...base} {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>;
export const Mail = (p: P) => <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
export const Thumb = (p: P) => <svg {...base} {...p}><path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7"/></svg>;
export const Check = (p: P) => <svg {...base} {...p}><circle cx="12" cy="12" r="9.5"/><path d="m8 12.5 3 3 5-6"/></svg>;
export const Users = (p: P) => <svg {...base} {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></svg>;
export const Rocket = (p: P) => <svg {...base} {...p}><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 10-5c0 3-1 7-5 10a22 22 0 0 1-4 2zM9 12H4s.5-3 2-4c1.6-1 5 0 5 0M12 15v5s3-.5 4-2c1-1.6 0-5 0-5"/></svg>;
export const Chart = (p: P) => <svg {...base} {...p}><path d="M3 20h18M6 16v-5M11 16V6M16 16v-8M21 16v-3"/></svg>;
export const Book = (p: P) => <svg {...base} {...p}><path d="M3 5a2 2 0 0 1 2-2h6v17H5a2 2 0 0 0-2 2zM21 5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 1 2 2z"/></svg>;
export const Building = (p: P) => <svg {...base} {...p}><path d="M4 21V5l8-3 8 3v16M2 21h20M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/></svg>;
export const Coins = (p: P) => <svg {...base} {...p}><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>;
export const Terminal = (p: P) => <svg {...base} {...p}><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>;
export const Sparkle = (p: P) => <svg {...base} {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>;
export const LinkedIn = (p: P) => <svg viewBox="0 0 24 24" {...p}><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M7 10h2.6v8H7zm1.3-4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM11 10h2.5v1.1c.4-.7 1.3-1.3 2.6-1.3 2.6 0 3 1.7 3 3.9V18h-2.6v-3.8c0-.9 0-2-1.3-2s-1.5.9-1.5 2V18H11z"/></svg>;
export const Google = (p: P) => <svg viewBox="0 0 24 24" {...p}><path fill="#4285f4" d="M22 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.4z"/><path fill="#34a853" d="M12 22.4c2.8 0 5.1-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.700 0-5-1.800-5.800-4.300H2.700v2.700A10.400 10.400 0 0 0 12 22.400z"/><path fill="#fbbc05" d="M6.200 14c-.2-.6-.3-1.300-.3-2s.1-1.400.3-2V7.300H2.700a10.400 10.400 0 0 0 0 9.400z"/><path fill="#ea4335" d="M12 5.800c1.500 0 2.900.5 4 1.600l3-3A10.400 10.400 0 0 0 2.700 7.300L6.200 10C7 7.500 9.300 5.800 12 5.800z"/></svg>;
export const XIcon = (p: P) => <svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M17.8 3h3L14.300 10.500 22 21h-6l-4.700-6.200L5.900 21h-3l7-8L2.500 3h6.200l4.300 5.700zm-1 16.200h1.700L7.700 4.700H5.900z"/></svg>;
export const Search = (p: P) => <svg {...base} {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
export const Grid = (p: P) => <svg {...base} {...p}><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>;
export const User = (p: P) => <svg {...base} {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>;
