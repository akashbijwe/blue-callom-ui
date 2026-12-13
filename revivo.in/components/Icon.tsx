const P: Record<string, string> = {
  hanger: "M12 6a2 2 0 1 0-2-2M12 6v2l8.5 5.5a1.2 1.2 0 0 1-.7 2.2H4.2a1.2 1.2 0 0 1-.7-2.2L12 8",
  shoe: "M3 16c0-3 1-6 3-8l3 2 3 1 3 1c3 0 6 1 6 4v2H3zM3 19h18M9 10l1.5 2.5M12 11l1.2 2.2",
  sofa: "M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v1.5h10V13a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2",
  washer: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 6.5h.01M11 6.5h.01",
  iron: "M3 18h18M3 18c0-5 4-9 9.5-9H16a5 5 0 0 1 5 5v4M9 13.5h6",
  bag: "M7 8h10a2 2 0 0 1 2 2v9H5v-9a2 2 0 0 1 2-2zM9 8V5h6v3M9 12v4M15 12v4",
  tag:"M3 12V4h8l10 10-8 8L3 12zM7.5 8h.01",
  store:"M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5",
  cap:"M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 2.7 3 6 3s6-1.500 6-3v-4.500M22 9v6",
  chip:"M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  growth:"M3 20h18M5 16l5-5 4 4 6-7M15 8h5v5",
  bulb:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z",
  handshake:"M3 11l4-4 4 2 4-2 6 5-5 6-3-2-3 2-3-3-4-2zM7 7l-4 4",
  sparkle:"M12 3l1.8 5.2L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  leaf: "M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19l7-7",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  copy: "M9 9h10v11H9zM5 15V4h10",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  plus: "M12 5v14M5 12h14",
  gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2 0-4-1-4-2.5S10 3 12 7zM12 7c2 0 4-1 4-2.5S14 3 12 7z",
};
export default function Icon({ name, size = 22, stroke = 1.8, fill = "none" }: { name: string; size?: number; stroke?: number; fill?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name] || P.check} /></svg>;
}
