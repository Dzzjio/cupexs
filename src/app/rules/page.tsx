import type { Metadata } from "next";
import Image from "next/image";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { Video } from "@/components/Video";

export const metadata: Metadata = {
  title: "Rules",
  description: "Official CupExS rules: participating teams, the jury, the tournament schedule, science battle roles, and the grading system.",
  alternates: { canonical: "/rules" },
};

const TOC: TocItem[] = [
  { id: "overview", label: "Rules overview" },
  { id: "teams", label: "Participating teams" },
  { id: "jury", label: "The jury" },
  {
    id: "schedule", label: "Rules and schedule", children: [
      { id: "days-1-2", label: "First and second working days" },
      { id: "semi-finals", label: "Semi-Finals" },
      { id: "grand-finale", label: "Grand Finale" },
    ],
  },
  {
    id: "grading", label: "Grading system", children: [
      { id: "sparring", label: "Sparring Session" },
      { id: "science-battle", label: "Science battle" },
      { id: "roles", label: "Team roles" },
      { id: "rejection", label: "Accepting or rejecting a problem" },
      { id: "stage-regulations", label: "Stage regulations" },
      { id: "scoresheet", label: "Scoresheet" },
      { id: "mean-score", label: "Mean score" },
      { id: "experimental-race", label: "Experimental race" },
    ],
  },
];

const STAGE: [string, number][] = [
  ["The Opponent challenges the Reporter for the problem", 1],
  ["The Reporter accepts or rejects the challenge", 1],
  ["Preparation of the Reporter", 3],
  ["Presentation of the report", 8],
  ["Clarifying questions of the Opponent to the Reporter", 2],
  ["Preparation of the Opponent", 2],
  ["Discussion between the Opponent and the Reporter", 8],
  ["The Opponent summarizes the report and the discussion", 2],
  ["Clarifying questions of the Reviewer to the Reporter and the Opponent", 2],
  ["Preparation of the Reviewer", 3],
  ["Presentation of the Reviewer", 4],
  ["What if questions from the Reviewer", 4],
  ["Concluding remarks of the Reporter", 1],
  ["Questions of the Jury", 6],
  ["The jury writes the scores", 5],
  ["The jury explains the scores", 5],
];
const STAGE_TOTAL = STAGE.reduce((sum, [, minutes]) => sum + minutes, 0);

const CASES = [
  { grades: [34, 37, 39, 40, 34, 32, 35], mean: "35.8571", deviation: "2.69542", t: "1.943", interval: "33.877 to 37.8366", dropped: [39, 40, 32], final: "35" },
  { grades: [22, 22, 22, 23, 27], mean: "23.2", deviation: "1.93907", t: "2.132", interval: "21.3512 to 25.0488", dropped: [27], final: "22.25" },
  { grades: [11, 10, 19, 19, 18, 21, 20, 19, 19, 19, 14, 18, 18, 17], mean: "17.2857", deviation: "3.1194", t: "1.71", interval: "15.7844 to 18.7871", dropped: [11, 10, 21, 20, 14], final: "18.4444" },
];

const DOC_SIZES = "(max-width: 900px) 100vw, 780px";

export default function Rules() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Rules</h1>
          <p>Who can take part, how the tournament runs, and how scores are calculated.</p>
        </div>
      </div>
      <div className="wrap doc">
        <TableOfContents items={TOC} />
        <div className="doc-body">
          <section>
            <h2 id="overview">Rules overview</h2>
            <Video id="jubT0LDoPrY" title="Introduction to CupExS" poster="/video/rules.jpg" showTitle={false} sizes={DOC_SIZES} />
          </section>

          <section>
            <h2 id="teams">Participating teams at CupExS</h2>
            <p>The tournament does not require the participating teams to represent any particular school or country, but instead, they must be bound only by a strong desire and curiosity for science. Participants may register without being a team leader. A complete team is composed of six secondary school students along with one or two team leaders. However, in special circumstances, the reglament of the tournament allows for teams of five, four or even three participants. Secondary school graduates can participate in CupExS in the year of their graduation. The composition of the team cannot be changed during the tournament. The team is headed by a Captain who is the official representative of the team during the tournament. Each team must have at least one person aged 18 or above who will take responsibility for all the members of the team.</p>
            <p>Moreover, individuals are welcome to engage with us without a pre-existing team, as we are dedicated to facilitating team formation by connecting like-minded participants either within their country or globally. This collaborative effort seeks to integrate individuals into cohesive units, fostering synergy within the project.</p>
            <p>Upon full completion of the registration phase, the team-building process begins. It is noteworthy to emphasize that the preparatory phase is an integral component of the competition trajectory. Participants are urged to partake in a series of preparatory sessions, encompassing a diverse array of instructional mediums such as video lectures, online and offline training. In person sessions are scheduled in advance of the official commencement of the tournament. Consequently, participants are advised to plan their attendance accordingly, departing earlier to ensure active engagement in these crucial preparatory endeavours.</p>
          </section>

          <section>
            <h2 id="jury">The Jury</h2>
            <p>The jury is composed of local specially prepared professionals along with team leaders from different countries. The local organising committee will make sure that the distribution of the jurors in the Science Battles is fair. One juror in each room will be assigned as the head juror who will introduce the teams and make all the announcements. All the jurors will be invited to the special preparation session before the start of the tournament. The team leaders cannot be members of the Jury in the Science Battle where their teams participate.</p>
          </section>

          <section>
            <h2 id="schedule">Rules and schedule of the tournament</h2>
            <Video id="Szmo6JIW628" title="Introduction to the tournament" poster="/video/tournament.jpg" showTitle={false} sizes={DOC_SIZES} />
            <div className="table-scroll">
              <table>
                <caption>The tournament at a glance</caption>
                <thead><tr><th scope="col">Working day</th><th scope="col">Problems</th><th scope="col">Outcome</th></tr></thead>
                <tbody>
                  <tr><th scope="row">First</th><td>Physics: P1, P2 and P3</td><td rowSpan={2}>Top 9 teams advance to the Semi-Finals</td></tr>
                  <tr><th scope="row">Second</th><td>Chemistry: C1, C2 and C3</td></tr>
                  <tr><th scope="row">Third</th><td>Physics and chemistry, 3 problems released on the day</td><td>Top 3 teams advance to the Grand Finale</td></tr>
                  <tr><th scope="row">Fourth</th><td>One problem for all finalists</td><td>The final Experimental Race decides the absolute winner</td></tr>
                </tbody>
              </table>
            </div>

            <h3 id="days-1-2">The first and second working days</h3>
            <p>The first working day of the tournament will be devoted to physics and only problems P1, P2 and P3 will be presented on this day. The second working day of the tournament will be devoted to chemistry and only problems C1, C2 and C3 will be presented on this day. Each day is divided into three stages:</p>
            <ol className="stages">
              <li><h4>Sparring Session</h4><p>In the first part, one member chosen from each team will individually write a short test, and according to the results, the teams will be divided into the positions of speaker, opponent and reviewer in the science battle.</p></li>
              <li><h4>Science Battle</h4><p>Before the beginning of a Science Battle, the Jury and the teams are introduced by the head juror.</p><p>Three or four teams participate in a Science Battle, depending on the total number of teams. The Science Battle is carried out in three (or four) Stages. In each Stage, a team plays one of the three roles: Reporter, Opponent, Reviewer. The teams will switch roles throughout the fight. Each team will have each role once.</p></li>
              <li><h4>Experimental Race</h4><p>Within the framework of the Experimental race, the teams will have to present how accurately they can work on the experiment and offer the best experimental results with the experimental materials provided on the spot.</p></li>
            </ol>
            <p className="note">The top 9 teams according to the rankings after the first two days advance to the semi-finals.</p>

            <h3 id="semi-finals">The third working day: Semi-Finals</h3>
            <p>The third working day of the tournament will be devoted to mixed problems of Physics and Chemistry, 3 problems in total. Those problems will be released to the teams directly in the course of the Semi-Finals. These Problems are research oriented and are solved by the Teams during the Semi-Finals. This day is divided into three stages:</p>
            <ol className="stages">
              <li><h4>Sparring Session</h4><p>In the first part, one member chosen from each team will individually write a short test, and according to the results, the teams will be divided into the positions of speaker, opponent and reviewer in the science battle. The results of the test will also decide which problems the teams will be working on during the preparation time (the team with the highest score will be the first and the team with the second highest score will be the second to choose their problem. The team with the lowest score will automatically work on the last problem).</p></li>
              <li><h4>Preparation</h4><p>During the preparation time teams will be working on their problems in independent rooms. The LOC will provide the teams with experimental materials and local experts who will assist them throughout this preparation.</p></li>
              <li><h4>Science Battle</h4><p>Before the beginning of a Science Battle, the Jury and the teams are introduced by the head juror.</p><p>Three teams participate in the Science Battle for the Semi-Finals. The Science Battle is carried out in three Stages. In each Stage, a team plays one of the three roles: Reporter, Opponent, Reviewer. The teams will switch roles throughout the fight. Each team will have each role once.</p></li>
            </ol>
            <p className="note">The top 3 teams according to the total rankings advance to the Grand Finale. The Finalist teams and the main problem of the tournament will be announced shortly after the Semi-Finals. During the preparation for the Grand Finale all of those 3 teams will be working on the same problem.</p>

            <h3 id="grand-finale">The fourth working day: Grand Finale</h3>
            <p>The Finalists will work on the experimental setup on the stage in front of an audience. Their workings will be broadcasted and they will be occasionally interviewed throughout the whole process. They will have to present their work and participate in the experimental race. The LOC will provide the teams with experimental materials and local experts who will assist them throughout this preparation. The absolute winner will be announced based only on the final Experimental Race.</p>
          </section>

          <section>
            <h2 id="grading">Grading system</h2>
            <h3 id="sparring">Sparring Session</h3>
            <p>For each correct answer to the test question, the captain will give the team one point. These scores will only determine the distribution of speaker, opponent and reviewer positions for the scientific battle, but will not be added to the final rating scores.</p>

            <h3 id="science-battle">Science battle</h3>
            <p>The presentation will be evaluated based on how deeply the problem is solved and how accurate the correspondence is between the presented theoretical model and the experiment. The presentations will be scored by an honorary jury. The opponent and reviewer teams will also be evaluated by the jury based on how much they deepen the issues presented by the speaker and how precisely they analyse and catch interesting details.</p>

            <h3 id="roles">The roles of the performers in the team</h3>
            <dl className="roles">
              <div><dt>The Reporter</dt><dd>presents the essence of the solution to the problem, attracting the attention of the audience to the main physical ideas and conclusions.</dd></div>
              <div><dt>The Opponent</dt><dd>puts questions to the Reporter and criticizes the report, pointing to possible inaccuracy and errors in the understanding of the problem and in the solution. The Opponent analyses the advantages and drawbacks of both the solution and the presentation of the Reporter. The discussion of the Opponent should not become a presentation of his/her own solution. In the discussion, the solution presented by the Reporter is discussed.</dd></div>
              <div><dt>The Reviewer</dt><dd>presents a short estimation of the presentations of Reporter and Opponent.</dd></div>
            </dl>
            <p className="note">Each participant can step on the stage maximum of 2 times during the science battle.</p>

            <h3 id="rejection">Problem acceptance and rejection rule</h3>
            <p>During the first two working days if the reporting team will not accept the problem suggested by the opponent team, the opponent team suggests another problem and the reporter loses 15% of the scores. In the case of rejection of the problem for the second time by the reporter, 30% of the scores are lost. During the Semi-Finals the reporter team has two “free” rejections. If the reporting team will not accept the third problem as well, the opponent team suggests another problem and the reporter loses 5% of the scores. Any consecutive rejection loses 5% more.</p>
            <p>If it is possible the opponent team is obliged to propose a problem that has not been presented yet to the reporter.</p>

            <h3 id="stage-regulations">Stage regulations</h3>
            <table className="numeric">
              <thead><tr><th scope="col">The performance order in the stage of a science battle</th><th scope="col">Reserved time in minutes</th></tr></thead>
              <tbody>{STAGE.map(([step, minutes]) => <tr key={step}><td>{step}</td><td>{minutes}</td></tr>)}</tbody>
              <tfoot><tr><th scope="row">Total</th><td>{STAGE_TOTAL}</td></tr></tfoot>
            </table>

            <h3 id="scoresheet">Science Battle scoresheet</h3>
            <p>With the help of the given scoresheet, every presentation of the reporter, opponent, and reviewer will be graded according to the detailed criteria. Under each box, a jury member will put down the score in accordance with the criteria. In the case of the reporter there is a maximum score of 50 and there are 6 penalty points for the wrong answers to the opponent, reviewer and jury questions. For the opponent there is a maximum score of 30 and there are 4 penalty points for the wrong answers to the reviewer and jury questions. For the reviewer, there is a maximum score of 20 and there are 2 penalty points for the wrong answers to the jury questions. After the summation of the scores from each of the boxes, the Final Score is calculated for each contestant. The backgrounds of the boxes are colored differently so the jury will not have trouble guiding themselves through the sheet and evaluating the contestants after three different stages, during the contestant’s preparation time.</p>
            <figure>
              <a href="/rules/scoresheet.png" target="_blank" rel="noopener">
                <Image src="/rules/scoresheet.png" alt="Science Battle scoresheet with the grading criteria for the Reporter, the Opponent and the Reviewer" width={3200} height={2209} sizes={DOC_SIZES} />
                <span>Open the full-size scoresheet</span>
              </a>
            </figure>

            <h3 id="mean-score">Mean score</h3>
            <p>After the jury has written the scores, the average score of the contestant is calculated. For this, a special calculator is used which works according to the following principle: we take the data of the jury’s scores and by using the student’s T distribution we create a 90 percent confidence interval. After having a fixed interval, we disregard all scores which are not in this interval (we also take into account the error of the jury’s score), and then we finally calculate the mean value of the remaining scores.</p>
            <p>For a better understanding, the mean score calculator can be viewed below, with three different cases, their score data, and calculated mean scores.</p>
            <div className="cases">
              {CASES.map((c, i) => (
                <table key={c.final} className="numeric">
                  <caption>Case {i + 1}</caption>
                  <tbody>
                    <tr><th scope="row">Grades</th><td>{c.grades.join(", ")}</td></tr>
                    <tr><th scope="row">First mean value</th><td>{c.mean}</td></tr>
                    <tr><th scope="row">Standard deviation</th><td>{c.deviation}</td></tr>
                    <tr><th scope="row">Student’s T distribution coefficient</th><td>{c.t}</td></tr>
                    <tr><th scope="row">Interval</th><td>{c.interval}</td></tr>
                    <tr><th scope="row">Eliminated scores</th><td>{c.dropped.join(", ")}</td></tr>
                  </tbody>
                  <tfoot><tr><th scope="row">Final score</th><td>{c.final}</td></tr></tfoot>
                </table>
              ))}
            </div>

            <h3 id="experimental-race">Experimental race</h3>
            <p>CupExS will provide all the necessary materials for the experimental races. Teams will compete only in the races corresponding to the problems which they presented. The maximum score in the experimental race will be 100. For each experiment, a certain preparation time will be given, so that the participants will get to know the experimental materials better, and as a result of some fixed number of attempts, their experimental score will be accepted.</p>
            <p>In experimental races the winning team will get the maximum score and every other team will get their scores based on how well they performed compared to the winning team (for example, if in the Physics Experimental Races the winning team covers the distance in 20 seconds and the other team covers it in 25 seconds, the winning team gets 100 marks and the second team will get 80 marks).</p>
          </section>
        </div>
      </div>
    </>
  );
}
