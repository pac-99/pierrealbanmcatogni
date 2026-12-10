import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { PasswordGate } from "@/components/password-gate";

export const Route = createFileRoute("/projects")({
  component: Projects,
  head: () => ({
    meta: [
      { title: "Projects — Pierre-Alban M. Catogni" },
      { name: "description", content: "Selected projects in strategy, product, and AI." },
    ],
  }),
});

type Project = {
  index: string;
  title: string;
  status: string;
  summary: string;
  tags: string[];
};

const projects: Project[] = [
  {
    index: "01",
    title: "Bedrock: AI-Powered Evidence Review Platform",
    status: "Cougar Strategy Group",
    summary:
      "Designed end-to-end an AI platform that optimizes document analysis and scoring workflows, cutting review time and standardizing case evaluation across teams.",
    tags: ["Agentic AI", "Microsoft [Copilot Studio / Power Automate / SharePoint]", "Product Design", "Workflow Design"],
  },
  {
    index: "02",
    title: "PERSPECTIVE: Underreported Geopolitical Insights",
    status: "Personal project · Prototype",
    summary:
      "A geopolitical intelligence platform I built with Claude to cover what mainstream international news overlooks. AI agents source and synthesize local, international and scholarly reporting, then organize it by country on an interactive world map with a curated library of articles and research.",
    tags: ["Claude", "Agentic AI", "Data Visualization", "Information Architecture"],
  },
  {
    index: "03",
    title: "Investor Portal for a Swiss International School Group",
    status: "Client work for Capital Engagement",
    summary:
      "A web portal I designed and built to present a private international school group in Switzerland to prospective investors. It sets out the group's business and real estate assets with their financial performance, so an investor can assess each opportunity in one place.",
    tags: ["Web Design", "Investor Relations", "AI-Assisted Development", "UX/UI Design"],
  },
  {
    index: "04",
    title: "AI Job Search Agent",
    status: "Personal project · In use",
    summary:
      "An agentic system I use to run my own job search. It finds and scores openings against my background, recommends which to pursue, and keeps a live tracker of every application and networking contact.",
    tags: ["Claude", "Agentic AI", "Workflow Design"],
  },
  {
    index: "05",
    title: "COURTS: An AI-Powered Platform for Pickleball Players",
    status: "Product Management class project, continued independently · Prototype",
    summary:
      "In BYU's Product Management course, a team of fellow students and I developed COURTS, a platform that shows pickleball players how busy nearby courts are so they can choose where to play. Within the team, I built the prototypes, mapped the user flows and designed the business model and go-to-market plan. I have since continued the project on my own, testing computer vision to estimate court occupancy from the visuals players share and from potential camera systems.",
    tags: ["Computer Vision", "Prototyping", "User Flows", "Go-to-Market"],
  },
  {
    index: "06",
    title: "FOUDE: Family Recipe and Meal Planning App",
    status: "Family project · Product concept",
    summary:
      "A private app where my family keeps its recipes and plans meals for gatherings together. Relatives post recipes to a shared feed, vote on the dishes proposed for each event on a shared calendar, and send checkable shopping lists straight to WhatsApp.",
    tags: ["Product Concept", "UX/UI Design", "Prototyping"],
  },
  {
    index: "07",
    title: "Other Personal Tools",
    status: "Personal projects · In daily use",
    summary:
      "Tools I designed and built with Claude to remove recurring friction from my daily routine, each taken from a first prototype to an app I rely on. My nutrition tracker replaces premium mainstream apps: I speak, type or send a picture of a meal, an integrated API turns it into macros, and a recommended health plan (e.i., nutrition and training) adjusts alongside it. My movie watchlist uses AI to match each title I add and enriches it from TMDB and OMDb, with an aggregated score from major rating systems. It offers every filter I need to choose a film and recommends titles when I am looking for something specific, with Apple-like ergonomics and user experience. My restaurant guide uses my Google Maps saved places as its source and lets me filter them however I need. I plan to extend it to all my saved lists in Google Maps, so I can filter each one as I wish, which Google Maps does not currently allow. All three run as standalone apps and web-apps on my iPhone.",
    tags: ["Claude", "Vercel", "Google Sheets", "Prototyping"],
  },
  {
    index: "08",
    title: "1920s vs 2020s: Testing Lagarde's Davos Claim",
    status: "Passion project · In progress",
    summary:
      "A data analysis testing Christine Lagarde's claim at Davos that the 2020s structurally mirror the 1920s. We compare the two decades on trade fragmentation, productivity, debt, inequality and geopolitical shifts.",
    tags: ["SQL", "Python", "Tableau", "Macroeconomics"],
  },
  {
    index: "09",
    title: "EU–DRC Cobalt Supply Chain",
    status: "Research paper",
    summary:
      "A research paper on the financial, ethical and compliance challenges in the cobalt supply chain between the Democratic Republic of the Congo and the EU.",
    tags: ["Research"],
  },
];

function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <Reveal as="section" className="pt-24 pb-16 md:pt-36 md:pb-24">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground mb-6">Selected Work</p>
        <h1 className="display text-[14vw] md:text-[88px] leading-[0.95]">
          Projects
        </h1>
      </Reveal>

      <PasswordGate>
      <div className="border-t border-border/70">
        {projects.map((p, idx) => (
          <Reveal
            as="article"
            key={p.index}
            delay={idx * 90}
            className="group grid grid-cols-12 gap-6 py-14 border-b border-border/70"
          >
            <div className="col-span-12 md:col-span-2">
              <span className="text-xs tabular-nums text-muted-foreground">{p.index}</span>
            </div>
            <div className="col-span-12 md:col-span-7">
              <h2 className="text-2xl md:text-3xl tracking-tight font-medium leading-tight">
                {p.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/75 max-w-xl">
                {p.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="text-[12px] text-foreground/70 border border-border rounded-full px-3 py-1"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-12 md:col-span-3 md:text-right">
              <p className="text-xs text-muted-foreground">{p.status}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <footer className="py-12 text-xs text-muted-foreground flex justify-between">
        <span>© Pierre-Alban M. Catogni</span>
        <span className="flex gap-6"><a href="https://www.linkedin.com/in/pierre-alban-catogni" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a><a href="mailto:pierrealban99@gmail.com" className="hover:text-foreground">Get in touch →</a></span>
      </footer>
      </PasswordGate>
    </div>
  );
}
