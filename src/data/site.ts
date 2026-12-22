export const SITE_URL = "https://cupexs.com";
export const CONTACT = { email: "info@cupexs.com", phone: "+995 551 103 364", tel: "+995551103364" };

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/rules", label: "Rules" },
  { href: "/problems", label: "Problems" },
  { href: "/cupexs-academy", label: "CupExS Academy", tag: "New" },
];

export const STATS = [
  { value: 8, suffix: "", label: "International Events" },
  { value: 150, suffix: "+", label: "Teams" },
  { value: 1000, suffix: "+", label: "Participants" },
];

export type Photo = { src: string; alt: string; width: number; height: number };
const moment = (n: number, alt: string, height = 1066): Photo => ({ src: `/moments/${n}.jpg`, alt, width: 1600, height });

export const MOMENTS: Photo[] = [
  moment(1, "Trophies and medals laid out before the award ceremony"),
  moment(2, "A team presenting in the auditorium during a science battle", 900),
  moment(3, "Orange model race car with a row of purple gear wheels", 900),
  moment(4, "Host speaking to a hall of participants", 900),
  moment(5, "Students in lab gowns running an experiment"),
  moment(6, "Participants gathered outdoors"),
  moment(7, "Model cars lined up for the Experimental Race", 900),
  moment(8, "A team holding the cup"),
  moment(9, "Participants in lab gowns and safety glasses"),
  moment(10, "Group photo on a football field"),
  moment(11, "Participants in front of an open-air stage"),
];

const view = (n: number, alt: string): Photo => ({ src: `/city/${n}.jpg`, alt, width: 1200, height: 899 });
export const CITY: Photo[] = [
  view(1, "Tbilisi TV tower above the city"),
  view(2, "Old town balconies"),
  view(3, "Balloon over the Mtkvari river"),
  view(4, "Mother of Georgia statue above the old town"),
  view(5, "City junction at night"),
  view(6, "Bridge of Peace at night"),
  view(7, "Chronicle of Georgia monument at night"),
  view(8, "Freedom Square statue at night"),
];

export type Person = { name: string; role: string; photo: string; email: string };
export const STAFF: Person[] = [
  { name: "Robiko Tsintsadze", role: "Founder, Host, General Council", photo: "robiko_tsintsadze.jpg", email: "robi.tsintsadze@gmail.com" },
  { name: "Nikoloz Tskitishvili", role: "Host, Head of Operations", photo: "nikoloz_tskitishvili.jpg", email: "nikoloz.tskitishvili@nyu.edu" },
  { name: "Apostolos Michaloudis", role: "General Council", photo: "apostolos.png", email: "michalap@anatolia.edu.gr" },
  { name: "Vano Kavtelashvili", role: "General Council", photo: "vano_kavtelashvili.png", email: "Vano.Kavtelashvili@autonoma.cat" },
  { name: "Lasha Khutsishvili", role: "General Council", photo: "lasha_khutsishvili.png", email: "lashaxuc@gmail.com" },
  { name: "Dachi Tchotashvili", role: "Head of Engineering", photo: "dachi_tschotashvili.jpg", email: "Dachi.Tchotashvhili@mbzuau.ac.ae" },
  { name: "Konstantine Butbaia", role: "Head of Jury", photo: "konstantine_butbaia.jpg", email: "konstantinebutbaia@gmail.com" },
  { name: "Saba Saghinadze", role: "Digital Products Developer", photo: "saba_saghinadze.png", email: "saba@sagh.in" },
  { name: "Nini Lalazashvili", role: "Audience Engagement Manager", photo: "nini_lalazashvili.jpg", email: "nino.lalazashvili@studbocconi.it" },
  { name: "Lizi Tsintsadze", role: "Administrator", photo: "lizi_tsintsadze.jpg", email: "litsintsadze@bog.ge" },
  { name: "Irina Tskitishvili", role: "Administrator", photo: "irina_tskitishvili.jpg", email: "tskitishviliirina09@gmail.com" },
  { name: "Giorgi Skhirtladze", role: "Visual Media Producer", photo: "giorgi_skhirtladze.jpg", email: "giorgiskhirtladze09@gmail.com" },
];

const MENTORS: [string, string][] = [
  ["Vano Kavtelashvili", "Chemistry Mentor"],
  ["Lasha Khutsishvili", "Chemistry Mentor"],
  ["Konstantine Butbaia", "Physics Mentor"],
  ["Dachi Tchotashvili", "Physics Mentor"],
];
export const PROGRAM_LEADS: Person[] = MENTORS.flatMap(([name, role]) =>
  STAFF.filter((p) => p.name === name).map((p) => ({ ...p, role })),
);

export type EventRole = "main" | "local";
export const EXPERIENCE: { year: string; events: { name: string; city: string; role: EventRole }[] }[] = [
  { year: "2021", events: [{ name: "IYPT", city: "Kutaisi", role: "local" }] },
  { year: "2022", events: [{ name: "IYNT", city: "Tskneti", role: "main" }, { name: "IOAA", city: "Kutaisi", role: "local" }] },
  { year: "2024", events: [{ name: "CupExS", city: "Batumi", role: "main" }, { name: "IYNT", city: "Batumi", role: "main" }] },
  {
    year: "2026",
    events: [
      { name: "CupExS", city: "Thessaloniki", role: "main" },
      { name: "IYNT", city: "Tbilisi", role: "main" },
      { name: "CupExS", city: "Tbilisi", role: "main" },
    ],
  },
];

export const UPDATES = [
  {
    date: "2026-11-21", dateLabel: "Nov 21, 2026", title: "CupExS 2027 will take place in July",
    text: "Save the dates for a full week of experiments, teamwork, and scientific problem solving with students from different countries.",
  },
  {
    date: "2026-11-21", dateLabel: "Nov 21, 2026", title: "This year’s host is Tbilisi, Georgia",
    text: "Tbilisi brings together history, energy, and a welcoming atmosphere that makes it a great setting for the tournament.",
    link: { href: "https://georgiantravelguide.com/en/tbilisi", label: "Learn more about Tbilisi" },
  },
  {
    date: "2026-11-21", dateLabel: "Nov 21, 2026", title: "CupExS Academy is now available",
    text: "Former participants and experienced mentors are ready to pass down the traditions and culture of the tournament.",
    link: { href: "/cupexs-academy", label: "Open CupExS Academy" },
  },
];
