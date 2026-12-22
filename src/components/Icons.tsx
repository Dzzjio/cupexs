const line = {
  fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
} as const;

export const ChevronLeft = () => <svg width="20" height="20" viewBox="0 0 20 20" {...line}><path d="M12.5 4l-6 6 6 6" /></svg>;
export const ChevronRight = () => <svg width="20" height="20" viewBox="0 0 20 20" {...line}><path d="M7.5 4l6 6-6 6" /></svg>;
export const ChevronUp = () => <svg width="20" height="20" viewBox="0 0 20 20" {...line}><path d="M4 12.5l6-6 6 6" /></svg>;
export const Close = () => <svg width="20" height="20" viewBox="0 0 20 20" {...line}><path d="M4 4l12 12M16 4L4 16" /></svg>;
export const Mail = () => <svg width="21" height="16" viewBox="0 0 22 17" {...line}><rect x="1" y="1" width="20" height="15" rx="3" /><path d="M2 3l9 6.5L20 3" /></svg>;
export const Play = () => <svg className="play" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#fff" /><path d="M26 21.5v21l17-10.5z" fill="currentColor" /></svg>;
