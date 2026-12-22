import type { Metadata } from "next";
import Image from "next/image";
import { People } from "@/components/People";
import { PROGRAM_LEADS } from "@/data/site";

export const metadata: Metadata = {
  title: "CupExS Academy",
  description: "International science preparation and mentorship from former participants and coaches of international tournaments, in groups of up to 10 students.",
  alternates: { canonical: "/cupexs-academy" },
};

const DIFFERENCES = [
  ["Small Groups, Individual Attention", "Every group is limited to 10 students, allowing mentors to closely follow each participant’s development and provide meaningful, personalized feedback."],
  ["Experience Passed Forward", "Learn directly from former participants and coaches of international tournaments such as IYPT and IYNT, gaining insight into scientific investigation, competition strategies, and established tournament practices."],
  ["Learning Through Real Projects", "Students develop theoretical explanations, design experiments, analyze data, and defend their findings. The emphasis is on independent thinking, creativity, and practical problem-solving rather than memorization."],
  ["Communication & Scientific Debate", "Dedicated training in presentation design, public speaking, scientific argumentation, and constructive criticism prepares students for the Reporter, Opponent, and Reviewer roles."],
  ["Documented Individual Progress", "We systematically track each student’s projects, assignments, experimental work, presentations, and mentor evaluations, building an evidence-based record of their development."],
  ["Personalized Final Recommendations", "Every participant receives an individual assessment with measurable results, documented progress, and specific recommendations for further development, based on their actual performance throughout the program."],
  ["Beyond the Classroom", "Additional sessions with invited scientists, researchers, and professionals expose students to academic and career paths beyond scientific competitions."],
];

export default function Academy() {
  return (
    <>
      <div className="page-head academy-head">
        <div className="wrap">
          <div>
            <h1>CupExS Academy</h1>
            <p>International science preparation and mentorship. Building the next generation of scientific talent.</p>
          </div>
          <div className="academy-photo">
            <Image src="/moments/5.jpg" alt="Students in lab gowns running an experiment with a mentor" fill preload sizes="(max-width: 900px) 100vw, 620px" />
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap intro-text">
          <p>Success in international science tournaments is rarely built overnight. The strongest participating countries often benefit from generations of former competitors passing down their experience, knowledge, and traditions to younger students. Over time, this creates a culture of scientific thinking, experimentation, and collaboration that continues to produce strong results.</p>
          <p>CupExS Academy aims to accelerate this process, giving students and emerging national teams access to the expertise and mentorship that would otherwise take years to develop. Through structured, project-based learning, our experienced mentors, including former participants and coaches of international scientific tournaments, help students develop the skills, confidence, and scientific independence needed to compete internationally.</p>
        </div>
      </section>

      <section className="wrap split split-sticky">
        <h2>What Makes CupExS Academy Different?</h2>
        <dl className="differences">
          {DIFFERENCES.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>A Foundation for the Future</h2>
          <p className="lead">CupExS Academy is designed not only to prepare students for their next tournament, but also to help establish a lasting culture of scientific inquiry and mentorship, one that future generations of participants can build upon.</p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="section-head"><h2>Program Leads</h2></div>
          <People people={PROGRAM_LEADS} />
        </div>
      </section>
    </>
  );
}
