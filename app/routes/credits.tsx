import { useState } from "react";
import type { MetaFunction } from "@remix-run/react";
import Terminal, { Prompt } from "~/components/Terminal";

export const meta: MetaFunction = () => {
  return [
    { title: "Credits - LMNTS" },
    {
      name: "description",
      content: "Credits and acknowledgments for the tools behind LMNTS.",
    },
  ];
};

const SECTIONS: Array<{
  category: string;
  items: Array<{ name: string; url?: string; license: string }>;
}> = [
  {
    category: "framework",
    items: [
      { name: "Remix", url: "https://remix.run", license: "MIT" },
      { name: "React", url: "https://react.dev", license: "MIT" },
      { name: "TypeScript", url: "https://www.typescriptlang.org", license: "Apache 2.0" },
    ],
  },
  {
    category: "styling & ui",
    items: [
      { name: "Tailwind CSS", url: "https://tailwindcss.com", license: "MIT" },
      { name: "React Icons", url: "https://react-icons.github.io/react-icons", license: "MIT" },
    ],
  },
  {
    category: "tools",
    items: [
      { name: "Vite", url: "https://vitejs.dev", license: "MIT" },
      { name: "PostCSS", url: "https://postcss.org", license: "MIT" },
      { name: "ESLint", url: "https://eslint.org", license: "MIT" },
    ],
  },
  {
    category: "icons & fonts",
    items: [
      { name: "Icons8 Line Awesome", url: "https://icons8.com/line-awesome", license: "MIT" },
      { name: "Simple Icons", url: "https://simpleicons.org", license: "CC0 1.0" },
      { name: "Tabler Icons", url: "https://tabler.io/icons", license: "MIT" },
      { name: "JetBrains Mono", url: "https://www.jetbrains.com/lp/mono", license: "SIL OFL" },
    ],
  },
  {
    category: "inspiration",
    items: [
      { name: "Classic terminal interfaces", license: "design inspiration" },
      {
        name: "ASCII Art Generator",
        url: "https://patorjk.com/software/taag/#p=display&f=ANSI%20Shadow",
        license: "creative inspiration",
      },
    ],
  },
];

const THANKS = [
  "Everyone who has ever contributed to the progression of technology and the internet that has led to this point",
  "All the beautiful people who have ever been a part of my life",
  "The open-source community for building amazing tools",
  "And thank you 🫵",
];

export default function CreditsPage() {
  const [open, setOpen] = useState<Record<string, boolean>>({ framework: true });

  return (
    <Terminal path="~">
      <Prompt path="~" command="cat credits.txt" />
      <h1 className="sr-only">Credits</h1>
      <p className="term-dim max-w-prose text-sm">
        A special shoutout to everyone and everything that has led to this
        very moment. Imagine those odds...
      </p>

      <Prompt path="~" command="ls credits/" />
      {SECTIONS.map((section) => {
        const isOpen = !!open[section.category];
        return (
          <div key={section.category}>
            <button
              type="button"
              className="term-row"
              aria-expanded={isOpen}
              onClick={() =>
                setOpen((prev) => ({
                  ...prev,
                  [section.category]: !prev[section.category],
                }))
              }
            >
              <span className="term-faint">{isOpen ? "▾" : "▸"}</span>
              <span className="term-name">{section.category}/</span>
              <span className="term-faint ml-auto text-[13px]">
                {section.items.length} items
              </span>
            </button>
            {isOpen && (
              <div className="term-reveal mb-3 ml-3 px-4 py-2 sm:ml-9">
                <ul className="space-y-1 text-sm">
                  {section.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-wrap items-baseline gap-x-3"
                    >
                      {item.url ? (
                        <a
                          className="term-link"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.name}
                        </a>
                      ) : (
                        <span>{item.name}</span>
                      )}
                      <span className="term-faint text-[13px]">{item.license}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}

      <Prompt path="~" command="cat special-thanks.txt" />
      <ul className="term-dim max-w-prose space-y-1 text-sm">
        {THANKS.map((thanks) => (
          <li key={thanks}>
            <span className="term-faint">- </span>
            {thanks}
          </li>
        ))}
      </ul>
    </Terminal>
  );
}
