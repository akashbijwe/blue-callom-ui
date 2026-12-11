"use client";
import Image from "next/image";
import { useState } from "react";
import { Google, LinkedIn, XIcon } from "./Icons";

function F({ label, req, cls, children }: { label: string; req?: boolean; cls: string; children: React.ReactNode }) {
  return <div className={`field ${cls}`}><label>{label}{req && <i> *</i>}</label>{children}</div>;
}

export default function ProfileForm() {
  const [bio, setBio] = useState("");
  return (
    <section className="glass card" id="details">
      <h2 className="card-title">Profile Details</h2>
      <div className="profile-layout">
        <form className="form-grid" onSubmit={(e) => e.preventDefault()}>
          <F label="UserName" req cls="c4"><input className="input" defaultValue="Shopmatename" /></F>
          <F label="First Name" req cls="c4"><input className="input" defaultValue="Shopmate" /></F>
          <F label="Last Name" req cls="c4"><input className="input" defaultValue="name" /></F>
          <F label="City" req cls="c3"><input className="input" placeholder="Please enter city" /></F>
          <F label="State" cls="c3"><input className="input" placeholder="State" /></F>
          <F label="Post Code" cls="c3"><input className="input" placeholder="Post Code" /></F>
          <F label="Country" req cls="c3"><select className="input" defaultValue="United States"><option>United States</option><option>India</option><option>United Kingdom</option><option>Canada</option></select></F>
          <F label="Email" req cls="c6"><input className="input" defaultValue="theshopmateplatform@gmail.com" /></F>
          <F label="Title" cls="c3"><input className="input" placeholder="Please enter title" /></F>
          <F label="Mobile Phone" cls="c3"><input className="input" placeholder="-" /></F>
          <F label="LinkedIn URL" req cls="c12"><input className="input" placeholder="Please enter LinkedIn URL" /><span className="hint">e.g. https://www.linkedin.com/...</span></F>
          <F label="Company URL" req cls="c6"><input className="input" placeholder="Please enter Company URL" /></F>
          <F label="Business email" req cls="c6"><input className="input" defaultValue="theshopmateplatform@gmail.com" /></F>
          <F label="Bio" cls="c12">
            <textarea className="input" maxLength={250} placeholder="Please enter Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
            <span className="hint">{250 - bio.length} Characters remaining</span>
          </F>
          <F label="How did you hear about BlueCallom?" cls="c6">
            <select className="input" defaultValue=""><option value="" disabled>Select source</option><option>LinkedIn</option><option>Google</option><option>Friend / Colleague</option><option>Event</option></select>
          </F>
          <div className="c12" style={{ textAlign: "center", marginTop: 6 }}><button className="btn btn-primary" style={{ minWidth: 160 }}>Save</button></div>
        </form>
        <div className="side-col">
          <div className="avatar lg"><Image src="/navax-mark.png" alt="Navax AI" width={90} height={95} /></div>
          <button className="btn btn-primary">Edit Photo</button>
          <div className="connect">
            <a href="#"><LinkedIn /> Please connect with LinkedIn</a>
            <a href="#" className="on"><Google /> Connected With Google</a>
            <a href="#"><XIcon /> Please connect with X</a>
          </div>
        </div>
      </div>
    </section>
  );
}
