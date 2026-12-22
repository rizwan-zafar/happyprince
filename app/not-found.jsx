import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section narrow">
      <h1>Page not found</h1>
      <p><Link className="btn" href="/">Back to the home page</Link></p>
    </section>
  );
}
