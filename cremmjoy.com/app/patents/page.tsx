import { PatentGrid } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Patents | Cremmjoy" };

export default function Patents() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Intellectual property</span><h1>Protected by US and international patents</h1><p>Cremmjoy&apos;s technology is protected across the United States, Europe, China and Japan.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}><div className="wrap"><Reveal><PatentGrid /></Reveal></div></section>
    </main>
  );
}
