import Link from "next/link";

export default function Pager({ path, q, current, pages }) {
  if (pages <= 1) return null;
  const href = (n) => `${path}?${new URLSearchParams({ ...(q ? { q } : {}), page: String(n) })}`;
  return (
    <nav className="pager">
      {current > 1 ? <Link className="btn ghost" href={href(current - 1)}>Previous</Link> : <span />}
      <span className="muted">Page {current} of {pages}</span>
      {current < pages ? <Link className="btn ghost" href={href(current + 1)}>Next</Link> : <span />}
    </nav>
  );
}
