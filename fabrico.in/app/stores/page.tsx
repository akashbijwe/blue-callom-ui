import { Locator } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Stores near you | Fabrico" };

export default function Stores() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Stores</span><h1>350+ stores. Probably one near you.</h1><p>Search your city to see Fabrico&apos;s local page, or walk in and drop your clothes.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}><div className="wrap narrow"><Reveal><Locator /></Reveal></div></section>
    </main>
  );
}
