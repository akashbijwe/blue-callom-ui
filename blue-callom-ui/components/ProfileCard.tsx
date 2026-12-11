import Image from "next/image";
import Link from "next/link";
import { Help, Home, Logout, Settings, Share } from "./Icons";

export default function ProfileCard() {
  return (
    <section className="glass card fade-in">
      <div className="card-title-row" style={{ marginBottom: 18 }}>
        <h2 className="card-title">My Profile</h2>
        <button className="icon-btn" aria-label="Share"><Share /></button>
      </div>
      <div className="profile-head">
        <div className="profile-name">Shopmate<br />name<small>BlueCallomer</small></div>
        <div className="avatar"><Image src="/navax-mark.png" alt="Navax AI" width={80} height={84} /></div>
      </div>
      <div className="coins"><small>Balance</small><strong>CC 2,500</strong></div>
      <button className="btn btn-primary btn-block">Create Referral Key</button>
      <p className="since">BlueCallomer Since - Dec 11, 2026</p>
      <div className="card-foot">
        <Link href="/profile" className="icon-btn" aria-label="Settings"><Settings /></Link>
        <button className="icon-btn" aria-label="Help"><Help /></button>
        <Link href="/dashboard" className="icon-btn" aria-label="Home"><Home /></Link>
        <Link href="/" className="icon-btn" aria-label="Log out"><Logout /></Link>
      </div>
    </section>
  );
}
