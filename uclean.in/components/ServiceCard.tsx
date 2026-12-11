import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/data";

export default function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={`/services/${s.slug}`} className="scard fade">
      <div className="ph"><Image src={s.img} alt={s.name} width={570} height={330} /></div>
      <div className="body"><h3>{s.name}</h3><p>{s.tag}</p><span className="more">Learn more →</span></div>
    </Link>
  );
}
