import Link from "next/link";
import { WavePattern } from "@/components/WavePattern";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="missing">
      <div className="wrap missing-grid">
        <div>
          <h1>This page does not exist</h1>
          <p>The address may be mistyped, or the page has moved.</p>
          <div className="actions">
            <Link href="/" className="button button-white">Go to the home page</Link>
            <Link href="/problems" className="button button-outline">View problems</Link>
          </div>
        </div>
        <div className="missing-code"><WavePattern word="404" /></div>
      </div>
    </div>
  );
}
