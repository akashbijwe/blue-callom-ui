import Image from "next/image";
import Link from "next/link";
import { Check, Google, LinkedIn, Sparkle } from "@/components/Icons";

const can = [
  "Create a breakthrough innovation within days not years",
  "Get compliance approvals in minutes",
  "Process orders from proposal to invoice with Agents",
];
const tones = [["#3ea6ff", "#7a5cff"], ["#36e2a0", "#22b8f2"], ["#ff9a3c", "#ff5ea8"]];
const steps = ["Register with Social Login", "Complete Your Profile", "Select an Agent or Flight", "Invite your team and partners"];

export default function Login() {
  return (
    <div className="login-page">
      <Image src="/logo.png" alt="BlueCallom" width={222} height={47} className="logo login-logo" priority />
      <section className="hero">
        <h1>Enterprise <span className="grad-text">AI workflow</span> Solutions</h1>
        <p>We create Enterprise AI Workflow Solutions, empowering teams to achieve goals that had been impossible before. All BlueCallom solutions work cross-functional and bridge silos. Imagine you can:</p>
        <ul className="can">{can.map((c, i) => (
          <li key={c} className="glass fade-in" style={{ "--c1": tones[i][0], "--c2": tones[i][1] } as React.CSSProperties}><span className="ic"><Check /></span>{c}</li>
        ))}</ul>
        <div className="steps">
          {steps.map((s, i) => <div className="step" key={s}><b className="grad-text">{i + 1}.</b>{s}</div>)}
        </div>
      </section>
      <section className="login-side">
        <div className="glass login-card fade-in">
          <Image src="/logo.png" alt="BlueCallom" width={222} height={47} className="logo" />
          <h2>Login/Register</h2>
          <p className="sub">Welcome — sign in to continue</p>
          <Link href="/dashboard" className="btn btn-social btn-block"><LinkedIn /> Login/Registration with LinkedIn</Link>
          <Link href="/dashboard" className="btn btn-social btn-block"><Google /> Login/Registration with Google</Link>
          <Link href="/dashboard" className="link">For Corporate Login</Link>
          <p className="legal">By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a><br />
            <span className="ai-badge"><Sparkle width={14} height={14} /> BlueCallom is using Artificial Intelligence</span></p>
        </div>
      </section>
    </div>
  );
}
