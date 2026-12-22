"use client";

import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; label: string; children?: { id: string; label: string }[] };

/** Side navigation that follows the reader. On small screens it folds into a bar under the header. */
export function TableOfContents({ items, lead }: { items: TocItem[]; lead?: React.ReactNode }) {
  const flat = items.flatMap((i) => [i, ...(i.children ?? [])]);
  const ids = flat.map((i) => i.id).join(" ");
  const [active, setActive] = useState(flat[0].id);
  const fold = useRef<HTMLDetailsElement>(null);
  const side = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = ids.split(" ").map((id) => document.getElementById(id)).filter((el) => el !== null);
    let frame = 0;
    const read = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      // The current section is the last heading that has reached the upper part of the screen.
      const passed = sections.filter((el) => el.getBoundingClientRect().top <= 190);
      const current = atEnd ? sections.at(-1) : passed.at(-1) ?? sections[0];
      if (current) setActive(current.id);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  // Keep the current entry visible when the list itself is taller than the screen.
  useEffect(() => {
    const box = side.current;
    const link = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !link) return;
    const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (top < 40 || top > box.clientHeight - 60) box.scrollTop += top - box.clientHeight / 2;
  }, [active]);

  const link = (item: { id: string; label: string }) => (
    <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} onClick={() => fold.current?.removeAttribute("open")}>
      {item.label}
    </a>
  );
  const list = (
    <ol>
      {items.map((item) => (
        <li key={item.id}>
          {link(item)}
          {item.children && <ol>{item.children.map((c) => <li key={c.id}>{link(c)}</li>)}</ol>}
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {lead && <div className="toc-lead-small">{lead}</div>}
      <details className="toc-fold" ref={fold}>
        <summary><span>Table of contents</span><span className="toc-now">{flat.find((i) => i.id === active)?.label}</span></summary>
        <nav aria-label="Table of contents">{list}</nav>
      </details>
      <aside className="toc" ref={side}>
        {lead && <div className="toc-lead">{lead}</div>}
        <nav aria-labelledby="toc-title"><h2 id="toc-title">Table of contents</h2>{list}</nav>
      </aside>
    </>
  );
}
