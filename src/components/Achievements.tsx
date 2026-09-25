import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";

import { ExternalLink } from "lucide-react";

const education = [
  {
    school: "BRAC University",
    degree: "B.Sc. in Computer Science and Engineering",
    when: "Aug '22 — Present",
    grade: "CGPA: 3.62",
    where: "Dhaka, Bangladesh",
  },
  {
    school: "Dhaka College",
    degree: "Higher Secondary Certificate — Science",
    when: "Jun '19 — Jun '21",
    grade: "CGPA: 5.00",
    where: "Dhaka, Bangladesh",
  },
];

const awards = [
  { icon: "🥈", title: "Queen's Commonwealth Essay", detail: "Silver Award, 2022" },
  { icon: "🥉", title: "Duke of Edinburgh International", detail: "Bronze Award, 2024" },
  { icon: "🎵", title: "Chhayanaut Sangeet Bidyaniketan", detail: "Certified Singer" },
  { icon: "🏆", title: "Best Volunteer", detail: "Dhaka College English Language Club" },
];

const publication = {
  title: "Climate Pattern Shift Index (CPSI)",
  subtitle: "A Machine Learning-Based Metric for Analysing Temporal Instability in Annual Temperature Profiles",
  venue: "FTNCT-08 International Conference — Accepted, Procedia Computer Science",
  url: "https://www.sciencedirect.com/science/article/pii/S1877050926015103?via%3Dihub",
};

export function Achievements() {
  return (
    <section id="publications" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="05" title="education & accolades" command="grep -r 'award\\|paper' ~/" />

        {/* Publication highlight */}
        <motion.a
          href={publication.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="block terminal-card rounded-md p-6 md:p-8 mb-12 relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-terminal/10 via-transparent to-amber/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs text-amber uppercase tracking-widest">
                <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
                featured publication
              </div>
              <span className="text-xs text-muted-foreground group-hover:text-terminal transition-colors flex items-center gap-1 font-mono">
                view paper <ExternalLink className="h-3.5 w-3.5 inline-block" />
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-terminal transition-colors">
              {publication.title}
            </h3>
            <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-3xl">
              {publication.subtitle}
            </p>
            <p className="mt-4 text-xs text-cyan">{publication.venue}</p>
          </div>
        </motion.a>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
              <span className="text-terminal">▸</span> education
            </h3>
            <div className="space-y-4">
              {education.map((e, i) => (
                <motion.div
                  key={e.school}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="terminal-card rounded-md p-5"
                >
                  <div className="flex justify-between items-baseline gap-2 mb-1">
                    <h4 className="text-lg font-bold text-foreground">{e.school}</h4>
                    <span className="text-xs text-amber whitespace-nowrap">{e.when}</span>
                  </div>
                  <p className="text-sm text-terminal">{e.degree}</p>
                  <p className="text-xs text-muted-foreground mt-2 flex justify-between">
                    <span>{e.where}</span>
                    <span className="text-amber">{e.grade}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
              <span className="text-terminal">▸</span> achievements
            </h3>
            <div className="space-y-3">
              {awards.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="terminal-card rounded-md p-4 flex items-center gap-4"
                >
                  <span className="text-2xl">{a.icon}</span>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-foreground">{a.title}</h4>
                    <p className="text-xs text-muted-foreground">{a.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
