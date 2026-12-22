"use client";

export default function ConfirmButton({ children, message }) {
  return (
    <button type="submit" className="link danger" onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
