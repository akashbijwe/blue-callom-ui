import type { CSSProperties, ReactNode } from "react";
import AnalyticsChart from "@/components/AnalyticsChart";
import { Book, Building, Chart, Coins, Help, Rocket, Terminal, Users } from "@/components/Icons";

type Tone = [string, string];
const tone = ([a, b]: Tone) => ({ "--c1": a, "--c2": b }) as CSSProperties;

function Tile({ title, icon, c, cls = "", badge, children }: { title: string; icon: ReactNode; c: Tone; cls?: string; badge?: string; children: ReactNode }) {
  return (
    <div className={`tile fade-in ${cls}`} style={tone(c)}>
      <div className="tile-head">
        <span className="chip">{icon}</span>
        <h3>{title}</h3>
        {badge ? <span className="badge">{badge}</span> : <Help className="help" />}
      </div>
      {children}
    </div>
  );
}
const Num = ({ n, label }: { n: number; label: string }) => <div className="num"><b>{n}</b><span>{label}</span></div>;
const Kpi = ({ icon, label, value, c }: { icon: ReactNode; label: string; value: string; c: Tone }) => (
  <div className="kpi panel" style={tone(c)}><span className="ico">{icon}</span><div><span>{label}</span><b>{value}</b></div></div>
);

const steps = [
  { t: "Register with Social Login", s: "done" },
  { t: "Complete Your Profile", s: "now", note: "55%" },
  { t: "Select an Agent or Flight", s: "" },
  { t: "Invite your team and partners", s: "" },
];

export default function Dashboard() {
  return (
    <>
      <section className="glass card fade-in">
        <h1 style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-.02em" }}>Welcome back, <span className="grad-text">Shopmate</span></h1>
        <p className="muted" style={{ marginTop: 8 }}>Your status is New Comer — explore Agents and AI Assets with your free coins.</p>
        <div className="kpis">
          <Kpi icon={<Users />} label="Employees" value="448" c={["#2f9bff", "#1d6bff"]} />
          <Kpi icon={<Building />} label="Departments" value="5" c={["#ff9a3c", "#ff5ea8"]} />
          <Kpi icon={<Chart />} label="Profile complete" value="55%" c={["#9a6bff", "#6a4be0"]} />
          <Kpi icon={<Coins />} label="Balance" value="CC 2,500" c={["#1fd391", "#16b97a"]} />
        </div>
      </section>

      <div className="dash-grid">
        <AnalyticsChart />
        <section className="glass card fade-in">
          <h2 className="card-title">Getting Started</h2>
          <div className="donut" style={{ "--p": 25 } as CSSProperties}><div><b>25%</b>Onboarding</div></div>
          <div className="step-list">
            {steps.map((s, i) => (
              <div key={s.t} className={`step-row panel ${s.s}`}>
                <span className="n">{s.s === "done" ? "✓" : i + 1}</span>{s.t}{s.note && <small>{s.note}</small>}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="glass card">
        <h2 className="card-title">My Applications</h2>
        <div className="tiles">
          <Tile title="Team" icon={<Users />} c={["#2f9bff", "#1d6bff"]} cls="wide">
            <div className="big">448<small>Employees</small></div>
            <div className="tile-sub">Your Profile</div>
            <div className="slider"><span style={{ width: "55%" }} /><i style={{ left: "55%" }} /></div>
            <div className="mini-row"><span><b>55%</b> Complete</span><span><b>0</b> Badge(s)</span></div>
          </Tile>
          <Tile title="Action Space" icon={<Rocket />} c={["#ff9a3c", "#ff5ea8"]} cls="wide">
            <div className="nums" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
              <Num n={0} label="Flight(s)" /><Num n={0} label="Application(s)" /><Num n={0} label="Agent(s)" /><Num n={0} label="Prompt(s)" />
            </div>
            <div className="tile-sub">Last Used</div>
            <p>No Recent Activity</p>
          </Tile>
          <Tile title="Analytics" icon={<Chart />} c={["#9a6bff", "#d46bff"]}>
            <p>Provides insights into how your agents and solutions perform across key metrics.</p>
            <p style={{ marginTop: 10 }}>These dashboards help you monitor trends, optimize efficiency, and make informed, data-driven decisions with clarity.</p>
          </Tile>
          <Tile title="Libraries" icon={<Book />} c={["#1fd391", "#19a8d6"]}>
            <div className="nums"><Num n={1} label="Library(s)" /><Num n={0} label="Application(s)" /></div>
            <div className="tile-sub">Most Used</div>
            <p>• Shopmate name&apos;s Personal Library - For Self</p>
          </Tile>
          <Tile title="Corp Portal" icon={<Building />} c={["#19c6c6", "#1e88ff"]} cls="hl" badge="Active">
            <div className="nums list">
              <Num n={5} label="Department(s)" /><Num n={2} label="Country(s)" /><Num n={0} label="CC" />
            </div>
          </Tile>
          <Tile title="Partner Portal" icon={<Coins />} c={["#ffb21c", "#ff7a45"]} cls="wide">
            <p>Partner Manager</p>
            <div className="nums" style={{ marginTop: 14 }}><Num n={0} label="Program(s)" /><Num n={0} label="Partner(s)" /></div>
          </Tile>
          <Tile title="GPTBlue Studio" icon={<Terminal />} c={["#ff5ea8", "#7a5cff"]} cls="wide">
            <div className="nums" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
              <Num n={0} label="Application(s)" /><Num n={0} label="Agent(s)" /><Num n={0} label="Prompt(s)" />
            </div>
          </Tile>
        </div>
      </section>
    </>
  );
}
