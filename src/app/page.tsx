import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ComicBook } from "@/components/ComicBook";
import { CountUp } from "@/components/CountUp";
import { Experience } from "@/components/Experience";
import { HostCity } from "@/components/HostCity";
import { People } from "@/components/People";
import { PhotoReel } from "@/components/PhotoReel";
import { Video } from "@/components/Video";
import { MOMENTS, STAFF, STATS, UPDATES } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Image src="/moments/7.jpg" alt="Three orange model cars on the start line of the Experimental Race, spectators along both sides of the track" fill preload fetchPriority="high" sizes="100vw" />
          <div className="wrap hero-copy">
            <p className="hero-when">Tbilisi, Georgia, July 2027</p>
            <h1>Experimental Sciences, teamwork, and creative problem solving.</h1>
            <div className="actions">
              <Link href="/problems" className="button button-white">View problems</Link>
              <Link href="/rules" className="button button-ghost">Read rules</Link>
            </div>
          </div>
        </div>
        <div className="wrap">
          <dl className="stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap intro">
        <div className="intro-text">
          <p>CupExS (Cup of Experimental Science) is an international science tournament where students tackle real-world challenges through hands-on projects, creativity, and experimentation. Working in teams, participants explore diverse fields of experimental science, from everyday phenomena to emerging technologies, developing their own ideas, designing experiments, and testing solutions without a predefined path to the answer.</p>
          <p>In science battles, teams present their findings, defend their ideas, challenge competing approaches, and think on their feet. The tournament culminates in the Experimental Race, a live scientific show where teams tackle new challenges under time pressure. Through this experience, students develop teamwork, critical thinking, public speaking, and problem-solving skills in a competitive international environment that prepares them for challenges far beyond the laboratory.</p>
        </div>
        <Video id="CnfwDGa4v2M" title="IYNT and CupExS 2026" poster="/moments/2.jpg" />
      </section>

      <PhotoReel title="Tournament moments" photos={MOMENTS} />
      <ComicBook />

      <section className="section">
        <div className="wrap">
          <div className="split">
            <h2>The Team Behind CupExS</h2>
            <div>
              <p className="lead">The Educational Initiatives Organization (EIO) creates opportunities for students to engage with science through experimentation, collaboration, and meaningful challenges.</p>
              <p>Our approach is shaped by our own experience as former participants of international olympiads and tournaments, many of whom are now educators. Having experienced these competitions firsthand, we understand their lasting impact and work to make similar opportunities accessible to more students.</p>
            </div>
          </div>
          <Experience />
          <p className="network">By participating in CupExS, you join a long-standing international network of students, educators, and alumni built through years of shared competitions, projects, and collaboration.</p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="section-head"><h2>Our staff</h2></div>
          <People people={STAFF} />
        </div>
      </section>

      <section className="section updates">
        <div className="wrap">
          <div className="section-head"><h2>Latest updates</h2></div>
          {UPDATES.map((u) => (
            <article key={u.title}>
              <time dateTime={u.date}>{u.dateLabel}</time>
              <h3>{u.title}</h3>
              <div>
                <p>{u.text}</p>
                {u.link && (u.link.href.startsWith("/")
                  ? <Link href={u.link.href}>{u.link.label}</Link>
                  : <a href={u.link.href} target="_blank" rel="noopener noreferrer">{u.link.label}</a>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <HostCity />

      <section className="closing">
        <div className="wrap section">
          <div>
            <h2>Ready to explore CupExS?</h2>
            <p>Start with the problems and see what CupExS is about.</p>
          </div>
          <Link href="/problems" className="button button-white">Explore problems</Link>
        </div>
      </section>
    </>
  );
}
