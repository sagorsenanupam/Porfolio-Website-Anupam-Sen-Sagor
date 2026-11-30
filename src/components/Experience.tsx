import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";

const jobs = [
  {
    company: "ELITE Research Lab LLC",
    role: "Research Intern — Part Time",
    when: "May '26 — Present",
    where: "Remote / USA",
    bullets: [
      "Executing complex research assignments advancing the frontiers of Explainable AI (XAI), Computer Vision and Generative AI.",
      "Exploring cutting-edge industry developments and contributing to transparent, impactful projects in a highly collaborative environment.", "Won 1st Position in Research Competition 2026; conducted research in Explainable AI (XAI), Computer Vision, and Generative AI.",
    ],
    tags: ["XAI", "Computer Vision", "GenAI"],
  },
  {
    company: "Qzentech",
    role: "Growth Intern — Part Time",
    when: "Oct '25 — Mar '26",
    where: "Remote / Bangladesh",
    bullets: [
      "CRM and marketing automation, lead generation pipelines and digital growth strategy.",
      "Analytics, reporting and conversion experiments.",
    ],
    tags: ["CRM", "Automation", "Analytics"],
  },
  {
    company: "Ascend AI",
    role: "Developer Intern — Part Time",
    when: "Jan '23 — Jan '25",
    where: "Remote / Bangladesh",
    bullets: [
      "Full-stack development across UI/UX, JavaScript, Node.js and React.js.",
      "Shipped user-facing interfaces and internal tooling.",
    ],
    tags: ["React", "Node.js", "UI/UX"],
  },
  {
    company: "Radiance by Afsana",
    role: "Media Manager — Part Time",
    when: "Jan '24 — Dec '24",
    where: "Remote / Bangladesh",
    bullets: ["Database, media operations and brand design."],
    tags: ["Design", "Media"],
  },
  {
    company: "10 Minute School",
    role: "Infographic Designer & Typist — Part Time",
    when: "Jun '23 — Nov '23",
    where: "Remote / Bangladesh",
    bullets: [
      "Certified Team Lead. Delivered 3 major project lines: School, College and University Admission.",
    ],
    tags: ["EdTech", "Graphic-Design", "Leadership"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="02" title="experience.log" command="tail -f experience.log" />

        <div className="relative">
          <div className="absolute left-2 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-terminal/0 via-border to-terminal/0" />

          {jobs.map((j, i) => (
            <motion.div
              key={j.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative pl-8 sm:pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-12 mb-10 md:mb-12 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
                }`}
            >
              <div className={`md:text-right ${i % 2 === 0 ? "" : "md:text-left"}`}>
                <div className="hidden md:block" />
              </div>

              <div className="relative">
                <span className={`absolute -left-[1.85rem] sm:-left-[2.35rem] md:left-auto top-3 h-3 w-3 rounded-full bg-terminal glow-terminal ring-4 ring-background ${i % 2 === 1 ? "md:-left-[2.5rem]" : "md:-left-[3.6rem]"}`} />
                <motion.div
                  whileHover={{ y: -3, borderColor: "var(--color-terminal)" }}
                  className="terminal-card rounded-md p-4 sm:p-6 transition-colors"
                >
                  <div className="flex items-center gap-2 text-[11px] text-amber uppercase tracking-widest mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
                    {j.when}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{j.company}</h3>
                  <p className="text-sm text-terminal mt-1">{j.role}</p>
                  <p className="text-xs text-muted-foreground mt-1">{j.where}</p>

                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {j.bullets.map((b, k) => (
                      <li key={k} className="flex gap-2">
                        <span className="text-terminal mt-1">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {j.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 border border-terminal/40 text-terminal rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
