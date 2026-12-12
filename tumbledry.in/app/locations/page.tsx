import Pic from "@/components/Pic";
import { Locator } from "@/components/Forms";

export const metadata = { title: "Store Locator | Tumbledry" };

export default function Locations() {
  return (
    <main>
      <section className="page-h"><div className="wrap hgrid"><div>
        <span className="eyebrow">India&apos;s largest dry clean &amp; laundry chain</span>
        <h1>Find the best dry clean shop near you</h1>
        <p className="lead">1600+ stores across 650+ cities. Trusted by 80 Lac+ customers. Select your city to book services now.</p></div>
        <Pic src="/img/STORE-LOCATION.webp" alt="Store locations map" ratio="4/3" contain /></div></section>
      <section className="sec"><div className="wrap"><Locator /></div></section>
    </main>
  );
}
