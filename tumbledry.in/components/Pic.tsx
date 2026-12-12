import Image from "next/image";
export default function Pic({ src, alt, ratio = "4/3", cls = "", priority = false, contain = false }: { src: string; alt: string; ratio?: string; cls?: string; priority?: boolean; contain?: boolean }) {
  return (
    <div className={`pic ${cls}`} style={{ aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 50vw" priority={priority} style={{ objectFit: contain ? "contain" : "cover" }} />
    </div>
  );
}
