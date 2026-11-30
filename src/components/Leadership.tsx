import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";

const roles = [
  {
    org: "Interactive Cares",
    role: "Campus Ambassador",
    when: "Nov '23 — Feb '24",
    where: "Dhaka, Bangladesh",
    bullets: [
      "Represented Interactive Cares on campus, driving student engagement and promoting skill-development programs.",
    ],
    tags: ["Community", "Leadership"],
  },
  {
    org: "BRAC University Finance and Accounting Club (FINACT)",
    role: "Senior Executive — Events & Execution",
    when: "Jul '23 — Feb '24",
    where: "Dhaka, Bangladesh",
    bullets: [
      "Planned and executed club events, coordinated cross-team logistics and managed on-ground operations.",
    ],
    tags: ["Events", "Team Coordination"],
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="py-16 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="06" title="leadership.log" command="cat ~/campus.log" />

        <div className="grid md:grid-cols-2 gap-6">
          {roles.map((r, i) => (
            <motion.div
              key={r.org}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="terminal-card rounded-md p-6"
            >
              <div className="flex items-center gap-2 text-[11px] text-amber uppercase tracking-widest mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
                {r.when}
              </div>
              <h3 className="text-xl font-bold text-foreground">{r.org}</h3>
              <p className="text-sm text-terminal mt-1">{r.role}</p>
              <p className="text-xs text-muted-foreground mt-1">{r.where}</p>

              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {r.bullets.map((b, k) => (
                  <li key={k} className="flex gap-2">
                    <span className="text-terminal mt-1">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 border border-terminal/40 text-terminal rounded-sm">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
