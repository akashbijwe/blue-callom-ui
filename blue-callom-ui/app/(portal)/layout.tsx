import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import ProfileCard from "@/components/ProfileCard";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <div className="shell">
        <aside className="stack sidebar">
          <ProfileCard />
        </aside>
        <main className="stack">{children}</main>
      </div>
      <Footer />
    </>
  );
}
