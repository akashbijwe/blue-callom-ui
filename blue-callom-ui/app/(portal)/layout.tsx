import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Rail from "@/components/Rail";
import ProfileCard from "@/components/ProfileCard";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Rail />
      <div className="main-wrap">
        <Header />
        <div className="shell">
          <aside className="stack sidebar"><ProfileCard /></aside>
          <main className="stack">{children}</main>
        </div>
        <Footer />
      </div>
    </>
  );
}
