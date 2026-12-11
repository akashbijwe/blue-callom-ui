import { Book, Building, Chart, Coins, Help, Rocket, Terminal, Users } from "@/components/Icons";

function Tile({ title, icon, children, disabled, accent }: { title: string; icon: React.ReactNode; children: React.ReactNode; disabled?: boolean; accent?: boolean }) {
  return (
    <div className={`tile fade-in ${disabled ? "disabled" : ""} ${accent ? "accent" : ""}`}>
      <div className="tile-head"><h3>{title}</h3><Help className="help" /></div>
      {children}
      <span className="bg-icon">{icon}</span>
    </div>
  );
}
const Row = ({ n, label }: { n: number; label: string }) => (
  <div className="tile-row"><b>{n}</b>{label}</div>
);

export default function Dashboard() {
  return (
    <section className="glass card">
      <h2 className="card-title">My Applications</h2>
      <div className="tiles">
        <Tile title="Team" disabled icon={<Users width="100%" height="100%" strokeWidth={1.2} />}>
          <Row n={448} label="Employees" />
          <div className="tile-sub">Your Profile</div>
          <div className="progress"><span style={{ width: "55%" }} /></div>
          <Row n={55} label="% Complete" />
          <Row n={0} label="Badge(s)" />
        </Tile>
        <Tile title="Action Space" disabled icon={<Rocket width="100%" height="100%" strokeWidth={1.2} />}>
          <Row n={0} label="Flight(s)" /><Row n={0} label="Application(s)" /><Row n={0} label="Agent(s)" /><Row n={0} label="Prompt(s)" />
          <div className="tile-sub">Last Used</div>
          <p>No Recent Activity</p>
        </Tile>
        <Tile title="Analytics" disabled icon={<Chart width="100%" height="100%" strokeWidth={1.2} />}>
          <p>Provides insights into how your agents and solutions perform across key metrics.</p>
          <p style={{ marginTop: 10 }}>These dashboards help you monitor trends, optimize efficiency, and make informed, data-driven decisions with clarity.</p>
        </Tile>
        <Tile title="Libraries" disabled icon={<Book width="100%" height="100%" strokeWidth={1.2} />}>
          <Row n={1} label="Library(s)" /><Row n={0} label="Application(s)" />
          <div className="tile-sub">Most Used</div>
          <p>• Shopmate name&apos;s Personal Library - For Self</p>
        </Tile>
        <Tile title="Corp Portal" accent icon={<Building width="100%" height="100%" strokeWidth={1.2} />}>
          <Row n={5} label="Department(s)" /><Row n={2} label="Country(s)" /><Row n={0} label="CC" />
        </Tile>
        <Tile title="Partner Portal" disabled icon={<Coins width="100%" height="100%" strokeWidth={1.2} />}>
          <p>Partner Manager</p>
          <div style={{ height: 8 }} />
          <Row n={0} label="Program(s)" /><Row n={0} label="Partner(s)" />
        </Tile>
        <Tile title="GPTBlue Studio" disabled icon={<Terminal width="100%" height="100%" strokeWidth={1.2} />}>
          <Row n={0} label="Application(s)" /><Row n={0} label="Agent(s)" /><Row n={0} label="Prompt(s)" />
        </Tile>
      </div>
    </section>
  );
}
