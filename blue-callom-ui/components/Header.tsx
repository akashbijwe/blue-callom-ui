import Image from "next/image";
import Link from "next/link";
import { Coins, Help, Mail, Search } from "./Icons";

export default function Header() {
  return (
    <header className="glass header">
      <Link href="/dashboard"><Image src="/logo.png" alt="BlueCallom" width={222} height={47} className="logo" priority /></Link>
      <div className="search"><Search /> Search agents, flights, libraries…</div>
      <div className="right">
        <div className="coin-pill"><Coins /> CC 2,500</div>
        <Link href="/messages" className="icon-btn" aria-label="Messages"><Mail /></Link>
        <button className="icon-btn" aria-label="Help"><Help /></button>
        <div className="avatar sm"><Image src="/navax-mark.png" alt="Navax AI" width={40} height={42} /></div>
      </div>
    </header>
  );
}
