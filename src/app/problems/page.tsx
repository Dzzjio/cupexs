import type { Metadata } from "next";
import { TableOfContents } from "@/components/TableOfContents";
import { EXPERIMENTAL_RACE, SCIENCE_BATTLE, type Problem } from "@/data/problems";

export const metadata: Metadata = {
  title: "Problems",
  description: "The official CupExS 2027 problem set: six Science Battle problems and two Experimental Race problems.",
  alternates: { canonical: "/problems" },
};

const PDF = "/files/cupexs-2027-problems.pdf";
const entries = (list: Problem[]) => list.map((p) => ({ id: p.id, label: `${p.number}. ${p.topic}` }));
const TOC = [
  { id: "science-battle", label: "Science Battle", children: entries(SCIENCE_BATTLE) },
  { id: "experimental-race", label: "Experimental Race", children: entries(EXPERIMENTAL_RACE) },
];

function ProblemList({ id, title, problems }: { id: string; title: string; problems: Problem[] }) {
  return (
    <section className="problem-group">
      <h2 id={id}>{title}</h2>
      {problems.map((p) => (
        <article key={p.id} className="problem">
          <h3 id={p.id}><span>Problem {p.number}</span> {p.topic}</h3>
          {p.paragraphs.map((text) => <p key={text.slice(0, 40)}>{text}</p>)}
        </article>
      ))}
    </section>
  );
}

export default function Problems() {
  return (
    <>
      <h1 className="sr-only">Problems for CupExS 2027</h1>
      <div className="wrap doc">
        <TableOfContents items={TOC} lead={<a className="button button-dark" href={PDF} target="_blank" rel="noopener">Download as PDF</a>} />
        <div className="doc-body">
          <ProblemList id="science-battle" title="Science Battle" problems={SCIENCE_BATTLE} />
          <ProblemList id="experimental-race" title="Experimental Race" problems={EXPERIMENTAL_RACE} />
          <p className="fine">The problems are authored by Dachi Tchotashvili and Vano Kavtelashvili. Selected, prepared, and edited by Robiko Tsintsadze and Nikoloz Tskitishvili. This official set of problems for the CupExS 2027 is approved by the General Council of CupExS and can be used only at the events endorsed by the General Council of the CupExS. Released in Tbilisi on December 1, 2026.</p>
        </div>
      </div>
    </>
  );
}
