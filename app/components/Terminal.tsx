import { useState, type ReactNode } from "react";
import { NavLink } from "@remix-run/react";

/**
 * The terminal window every page lives in: title bar, command-style nav
 * that is always visible, a working `help`, and the blinking cursor.
 * Classic terminal first, with the phosphor turned down (see tailwind.css).
 */

const NAV = [
  { to: "/", label: "cd ~/", end: true },
  { to: "/projects", label: "cd projects/", end: false },
  { to: "/hans", label: "cd hans/", end: false },
  { to: "/credits", label: "cat credits.txt", end: false },
];

export function Prompt({
  path,
  command,
  children,
}: {
  path: string;
  command?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mt-6 mb-2 flex flex-wrap items-baseline gap-x-2">
      <span className="term-prompt">
        guest@lmnts<span className="term-path">:{path}$</span>
      </span>
      {command ? <span className="term-cmd">{command}</span> : null}
      {children}
    </div>
  );
}

export default function Terminal({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="term-window min-h-screen text-[15px] leading-relaxed">
      <header
        className="relative z-10 flex items-center gap-2 border-b px-4 py-2.5 text-[13px]"
        style={{
          background: "var(--term-panel)",
          borderColor: "var(--term-border-soft)",
          color: "var(--term-dim)",
        }}
      >
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#8a5a4e" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#8a7a4e" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#4e7a5c" }} />
        <span className="ml-2">guest@lmnts: {path}</span>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 py-6 sm:px-6">
        <nav aria-label="Site" className="flex flex-wrap gap-1.5">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `term-navlink${isActive ? " active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            className={`term-navlink${helpOpen ? " active" : ""}`}
            aria-expanded={helpOpen}
            onClick={() => setHelpOpen((open) => !open)}
          >
            help
          </button>
        </nav>

        {helpOpen && (
          <div
            className="term-reveal mt-3 rounded-lg border border-dashed px-4 py-3 text-sm"
            style={{ borderColor: "#2c4a36", color: "var(--term-dim)" }}
          >
            <div>
              <span className="term-cmd">cd</span> go somewhere ·{" "}
              <span className="term-cmd">ls</span> look around ·{" "}
              <span className="term-cmd">cat</span> read a file
            </div>
            <div className="term-faint">
              Or just click. Everything here is clickable too, and rows with a
              ▸ unfold in place.
            </div>
          </div>
        )}

        {children}

        <Prompt path={path}>
          <span className="term-cursor" aria-hidden="true" />
        </Prompt>
      </main>

      <footer
        className="relative z-10 flex flex-wrap justify-between gap-2 border-t px-4 py-3 text-[13px] sm:px-6"
        style={{
          borderColor: "var(--term-border-soft)",
          color: "var(--term-faint)",
        }}
      >
        <span>© {new Date().getFullYear()} LMNTS</span>
        <span>trying to make the world a better place</span>
      </footer>
    </div>
  );
}
