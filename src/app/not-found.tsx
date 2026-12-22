import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap section missing">
      <h1>This page does not exist</h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <Link href="/" className="button button-dark">Go to the home page</Link>
    </div>
  );
}
