"use client";

import { useEffect, useSyncExternalStore } from "react";

const KEY = "academy-seen";
const listeners = new Set<() => void>();
let seen: boolean | undefined;

const read = () => {
  if (seen === undefined) {
    try { seen = localStorage.getItem(KEY) !== null; } catch { seen = false; } // Storage can be blocked
  }
  return seen;
};
const markSeen = () => {
  seen = true;
  try { localStorage.setItem(KEY, "1"); } catch {}
  listeners.forEach((notify) => notify());
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
};

/** "New" on a menu link. Dissolves shortly after the page is first opened, and stays away on later visits. */
export function NewTag({ entered }: { entered: boolean }) {
  const hidden = useSyncExternalStore(subscribe, read, () => true);

  useEffect(() => {
    // Not cancelled on leaving, so a quick visit still counts
    if (entered && !read()) setTimeout(markSeen, 500);
  }, [entered]);

  return <span className="nav-new" data-visible={hidden ? undefined : ""}>New</span>;
}
