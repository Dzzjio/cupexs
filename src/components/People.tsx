import Image from "next/image";
import type { Person } from "@/data/site";
import { Mail } from "./Icons";

export function People({ people }: { people: Person[] }) {
  return (
    <ul className="people">
      {people.map((p) => (
        <li key={p.name}>
          <Image src={`/staff/${p.photo}`} alt="" width={240} height={240} sizes="160px" />
          <h3>{p.name}</h3>
          <p>{p.role}</p>
          <a href={`mailto:${p.email}`} aria-label={`Email ${p.name}`}><Mail /></a>
        </li>
      ))}
    </ul>
  );
}
