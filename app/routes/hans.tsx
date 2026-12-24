import { useState } from "react";
import type { MetaFunction } from "@remix-run/react";
import {
  LiaGithub,
  LiaLinkedin,
  LiaYoutube,
  LiaTwitter,
  LiaInstagram,
  LiaDiscord,
  LiaSteam,
  LiaPatreon,
  LiaPaypal,
} from "react-icons/lia";
import { SiKofi } from "react-icons/si";
import Terminal, { Prompt } from "~/components/Terminal";
import { skills, type SkillItem } from "~/data/hans";

export const meta: MetaFunction = () => {
  return [
    { title: "Hans Husurianto - LMNTS" },
    {
      name: "description",
      content:
        "Hans Husurianto, full stack developer. Projects, the full skills list, and contact links.",
    },
  ];
};

const SOCIALS = [
  { name: "GitHub", url: "https://github.com/HansAnonymous", Icon: LiaGithub },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/hansanonymous/", Icon: LiaLinkedin },
  { name: "YouTube", url: "https://www.youtube.com/hansanonymous", Icon: LiaYoutube },
  { name: "X", url: "https://x.com/HxnsAnonymous", Icon: LiaTwitter },
  { name: "Instagram", url: "https://www.instagram.com/hansanonymous/", Icon: LiaInstagram },
  { name: "Discord", url: "https://discord.gg/JVWhvFMVpN", Icon: LiaDiscord },
  { name: "Steam", url: "https://steamcommunity.com/id/hansanonymous/", Icon: LiaSteam },
  { name: "Patreon", url: "https://www.patreon.com/hansanonymous", Icon: LiaPatreon },
  { name: "Ko-fi", url: "https://ko-fi.com/hansanonymous", Icon: SiKofi },
  { name: "PayPal", url: "https://paypal.me/hansanonymous", Icon: LiaPaypal },
];

const PREVIEW = 6;

function sortSkills(items: SkillItem[]): SkillItem[] {
  const priority: Record<string, number> = { using: 3, learning: 2, none: 1 };
  const best = (statuses: string[]) =>
    Math.max(...statuses.map((s) => priority[s] || 0));
  return [...items].sort(
    (a, b) =>
      b.rating - a.rating ||
      best(b.status) - best(a.status) ||
      a.name.localeCompare(b.name)
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="term-amber text-[11px] tracking-[1px]" aria-label={`${rating} of 5`}>
      {"★".repeat(rating)}
      <span style={{ opacity: 0.25 }}>{"★".repeat(5 - rating)}</span>
    </span>
  );
}

function SkillRow({ skill }: { skill: SkillItem }) {
  const label = (
    <>
      {skill.name}
      {skill.status.includes("using") && (
        <span title="Currently using" className="ml-1.5 text-[11px]">⚡</span>
      )}
      {skill.status.includes("learning") && (
        <span title="Currently learning" className="ml-1.5 text-[11px]">📚</span>
      )}
    </>
  );
  return (
    <li className="flex items-baseline justify-between gap-2">
      {skill.url && skill.url !== "#" ? (
        <a
          href={skill.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          title={`Visit ${skill.name}`}
        >
          {label}
        </a>
      ) : (
        <span>{label}</span>
      )}
      <Stars rating={skill.rating} />
    </li>
  );
}

export default function HansPortfolio() {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    Frontend: true,
  });
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <Terminal path="~/hans">
      <Prompt path="~/hans" command="cat profile.txt" />
      <div className="term-reveal ml-3 px-4 py-2 sm:ml-9">
        <h1 className="term-bright text-xl font-bold">Hans Husurianto</h1>
        <div className="term-amber text-sm">Full Stack Developer · United States</div>
        <p className="term-dim mt-2 max-w-prose text-sm">
          Trying to make the world a better place, one line of code at a time.
          I love to constantly learn, and I am always working on my next
          project, no matter if it succeeds or fails.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {SOCIALS.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              title={name}
              aria-label={name}
              className="term-dim transition-transform hover:scale-110"
              style={{ color: "#9fc7aa" }}
            >
              <Icon size={24} />
            </a>
          ))}
          <a className="term-link text-sm" href="mailto:hans@lmnts.me">
            hans@lmnts.me
          </a>
        </div>
      </div>

      <Prompt path="~/hans" command="ls skills/">
        <span className="term-faint text-[13px]">
          the whole list, not the resume cut
        </span>
      </Prompt>

      {skills.map((group) => {
        const total = group.subcategories.reduce(
          (sum, sub) => sum + sub.items.length,
          0
        );
        const open = !!openCategories[group.category];
        return (
          <div key={group.category}>
            <button
              type="button"
              className="term-row"
              aria-expanded={open}
              onClick={() =>
                setOpenCategories((prev) => ({
                  ...prev,
                  [group.category]: !prev[group.category],
                }))
              }
            >
              <span className="term-faint">{open ? "▾" : "▸"}</span>
              <span className="term-name">{group.category.toLowerCase()}/</span>
              <span className="term-faint ml-auto text-[13px]">{total} items</span>
            </button>

            {open && (
              <div className="term-reveal mb-3 ml-3 px-4 py-2 sm:ml-9">
                {group.subcategories.map((sub) => {
                  const key = `${group.category}/${sub.name}`;
                  const sorted = sortSkills(sub.items);
                  const showAll = !!expanded[key];
                  const visible = showAll ? sorted : sorted.slice(0, PREVIEW);
                  return (
                    <div key={sub.name} className="mb-3 last:mb-1">
                      <h2 className="term-amber mt-2 text-[13px] font-semibold">
                        {sub.name.toLowerCase()}/
                      </h2>
                      <ul className="mt-1 grid grid-cols-1 gap-x-8 gap-y-0.5 text-sm sm:grid-cols-2">
                        {visible.map((skill) => (
                          <SkillRow key={skill.name} skill={skill} />
                        ))}
                      </ul>
                      {sorted.length > PREVIEW && (
                        <button
                          type="button"
                          className="term-link mt-1.5 text-[13px]"
                          aria-expanded={showAll}
                          onClick={() =>
                            setExpanded((prev) => ({
                              ...prev,
                              [key]: !prev[key],
                            }))
                          }
                        >
                          {showAll
                            ? "show fewer"
                            : `expand all ${sorted.length} →`}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <p className="term-faint mt-4 text-[13px]">
        ⚡ currently using · 📚 currently learning. Tools that fall under
        multiple categories appear in each, on purpose.
      </p>
    </Terminal>
  );
}
