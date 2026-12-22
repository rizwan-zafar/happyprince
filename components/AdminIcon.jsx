const PATHS = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  box: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
  tag: "M3 12V3h9l9 9-9 9-9-9zM7.5 7.5h.01",
  book: "M4 5a2 2 0 012-2h14v16H6a2 2 0 00-2 2V5zM4 21V5",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  gear: "M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  logout: "M9 4H4v16h5M16 8l4 4-4 4M20 12H9",
  click: "M9 9l11 4-5 2-2 5-4-11zM5 5L3.5 3.5M9 4V2M4 9H2",
};

export default function AdminIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
