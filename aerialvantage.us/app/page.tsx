import Image from "next/image";
import Link from "next/link";
import HeroStage from "@/components/HeroStage";
import Ico from "@/components/Ico";
import { IndustryPanels, NdviCompare } from "@/components/Interactive";
import MissionPlanner from "@/components/MissionPlanner";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { NEWS, OFFERINGS, WHY } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HeroStage />

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">What we do</span><h2 className="h2"><Kinetic text="From flight to *decision.*" /></h2>
            <p className="lead">Plan the mission, fly it, manage the data and apply AI. Use the whole stack or just the piece you need.</p></Reveal>
          <div className="offer">
            {OFFERINGS.map((o, n) => (
              <Reveal key={o.t} delay={n * 70}>
                <Spot className="ocard">
                  <Link href={o.href}>
                    <span className="oi"><Ico name={o.i} size={24} /></span>
                    <span className="otag">{o.tag}</span>
                    <h3>{o.t}</h3><p>{o.d}</p>
                    <span className="lnk">Learn more <Ico name="arrow" size={16} /></span>
                  </Link>
                </Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark" id="planner">
        <div className="wrap">
          <Reveal className="mp-head">
            <div><span className="eyebrow light">FLOE · Mission planning</span><h2 className="h2"><Kinetic text="Plan a mission. *Right here.*" /></h2></div>
            <p className="lead">Drop waypoints, reorder them for the shortest route and watch the plan route around restricted airspace.</p>
          </Reveal>
          <Reveal delay={80}><MissionPlanner /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Industries</span><h2 className="h2"><Kinetic text="One platform. *Every* acre, line and site." /></h2></Reveal>
          <Reveal delay={80}><IndustryPanels /></Reveal>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Agriculture intelligence</span>
            <h2 className="h2"><Kinetic text="See what the *eye* can&apos;t." /></h2>
            <p className="lead">Red-edge and NIR bands, NDVI and NDRE, and thermal imaging give growers centimeter-level maps for crop management, weed detection and irrigation planning.</p>
            <ul className="ticks">
              <li>Drag the slider to compare true colour with a vegetation-index view.</li>
              <li>Drone-based intelligent farming can raise yields by up to 5%, cited by Aerial Vantage from Mordor Intelligence.</li>
            </ul>
            <Link className="btn btn-p" href="/services">See agriculture services <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={100}><NdviCompare /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Why Aerial Vantage</span><h2 className="h2"><Kinetic text="Aviation DNA. *Data* intelligence." /></h2></Reveal>
          <div className="why">
            {WHY.map((w, n) => (
              <Reveal key={w.t} delay={n * 50}>
                <div className="wcard"><span className="wi"><Ico name={w.i} size={22} /></span><div><h3>{w.t}</h3><p>{w.d}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Latest</span><h2 className="h2"><Kinetic text="News from the *flight line.*" /></h2>
            <Link className="btn btn-o" href="/company#news">All news <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={100}>
            <ul className="news">{NEWS.map((n) => (<li key={n.u}><a href={n.u} target="_blank" rel="noreferrer"><time>{n.d}</time><span>{n.t}</span><Ico name="arrow" size={18} /></a></li>))}</ul>
          </Reveal>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <div><h2><Kinetic text="Ready to take your business to *new heights?*" /></h2><p>Robust geospatial intelligence software is closer than you think.</p></div>
          <Link className="btn btn-w" href="/contact">Schedule a demo <Ico name="arrow" size={18} /></Link>
        </div>
      </section>
    </>
  );
}
