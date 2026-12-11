import type { CSSProperties, ReactNode } from "react";
import { Book, Building, Chart, Coins, Help, Rocket, Terminal, Users } from "@/components/Icons";

type Tone = [string, string];
const tone = ([a, b]: Tone, extra?: CSSProperties) => ({ "--c1": a, "--c2": b, ...extra }) as CSSProperties;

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

export default function Dashboard() {
  return (
    <>
      <section className="glass welcome fade-in">
        <div>
          <h1>Welcome back, <span className="grad-text">Shopmate</span></h1>
          <p>Your status is New Comer — explore Agents and AI Assets with your free coins.</p>
        </div>
        <div className="stats">
          <div className="stat"><b>CC 2,500</b><span>Balance</span></div>
          <div className="stat"><b>55%</b><span>Profile complete</span></div>
        </div>
      </section>

      <section className="glass card">
        <h2 className="card-title">My Applications</h2>
        <div className="tiles">
          <Tile title="Team" icon={<Users />} c={["#3ea6ff", "#5b6bff"]} cls="wide">
            <div className="team-row">
              <div><div className="big">448<small>Employees</small></div></div>
            </div>
            <div className="tile-sub">Your Profile</div>
            <div className="team-row">
              <div className="ring" style={{ "--p": 55, "--c1": "#3ea6ff" } as CSSProperties}><span>55%</span></div>
              <div className="nums" style={{ flex: 1 }}><Num n={55} label="% Complete" /><Num n={0} label="Badge(s)" /></div>
            </div>
          </Tile>
          <Tile title="Action Space" icon={<Rocket />} c={["#ff9a3c", "#ff5ea8"]} cls="wide">
            <div className="nums" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
              <Num n={0} label="Flight(s)" /><Num n={0} label="Application(s)" /><Num n={0} label="Agent(s)" /><Num n={0} label="Prompt(s)" />
            </div>
            <div className="tile-sub">Last Used</div>
            <p>No Recent Activity</p>
          </Tile>
          <Tile title="Analytics" icon={<Chart />} c={["#8b6bff", "#d46bff"]}>
            <p>Provides insights into how your agents and solutions perform across key metrics.</p>
            <p style={{ marginTop: 10 }}>These dashboards help you monitor trends, optimize efficiency, and make informed, data-driven decisions with clarity.</p>
          </Tile>
          <Tile title="Libraries" icon={<Book />} c={["#36e2a0", "#22b8f2"]}>
            <div className="nums"><Num n={1} label="Library(s)" /><Num n={0} label="Application(s)" /></div>
            <div className="tile-sub">Most Used</div>
            <p>• Shopmate name&apos;s Personal Library - For Self</p>
          </Tile>
          <Tile title="Corp Portal" icon={<Building />} c={["#22e0f2", "#3ea6ff"]} cls="hl" badge="Active">
            <div className="nums list">
              <Num n={5} label="Department(s)" /><Num n={2} label="Country(s)" /><Num n={0} label="CC" />
            </div>
          </Tile>
          <Tile title="Partner Portal" icon={<Coins />} c={["#ffd23c", "#ff9a3c"]} cls="wide">
            <p>Partner Manager</p>
            <div className="nums" style={{ marginTop: 14 }}><Num n={0} label="Program(s)" /><Num n={0} label="Partner(s)" /></div>
          </Tile>
          <Tile title="GPTBlue Studio" icon={<Terminal />} c={["#ff5ea8", "#8b6bff"]} cls="wide">
            <div className="nums" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
              <Num n={0} label="Application(s)" /><Num n={0} label="Agent(s)" /><Num n={0} label="Prompt(s)" />
            </div>
          </Tile>
        </div>
      </section>
    </>
  );
}
