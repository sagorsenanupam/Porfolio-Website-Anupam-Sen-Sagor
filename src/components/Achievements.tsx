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
    grade: "GPA: 5.00",
    where: "Dhaka, Bangladesh",
  },
  {
    school: "The University of Tokyo",
    degree: "Certificate — GCI World Data Science Course (Passed Final Assessment)",
    when: "Apr '26 — Aug '26",
    grade: "Completed",
    where: "Matsuo-Iwasawa Laboratory · Remote",
  },
];

const awards = [
  { icon: "🏆", title: "1st Position — Research Competition 2026", detail: "ELITE Research Lab LLC · ML & Predictive Modeling" },
  { icon: "🤖", title: "Finalist — Infinity AI BuildFest 2026", detail: "AI-driven EdTech solution for Bangladesh" },
  { icon: "🥈", title: "Queen's Commonwealth Essay", detail: "Silver Awarded" },
  { icon: "🥉", title: "Duke of Edinburgh International", detail: "Bronze Awarded" },
  { icon: "🎵", title: "Chhayanaut Sangeet Vidyayatan", detail: "Certified Singer" },
  { icon: "🏅", title: "Best Volunteer", detail: "Dhaka College English Language Club" },
];

const publication = {
  title: "Climate Pattern Shift Index (CPSI)",
  subtitle: "A Machine Learning-Based Metric for Analysing Temporal Instability in Annual Temperature Profiles",
  venue: "FTNCT-08 International Conference — Accepted, Procedia Computer Science, Elsevier, 2026",
  url: "https://www.sciencedirect.com/science/article/pii/S1877050926015103?via%3Dihub",
};

const workingPapers = [
  {
    title: "PhysDualNet: Physics-Guided Dual-Stream Underwater Depth Estimation",
    authors: "Anupam Sen Sagor, A. A. Z. Rafi, I. Ahmed",
    detail: "Dual-stream SE-attention network fusing Beer-Lambert priors with ResNet-18; 0.503 AbsRel on USOD10K.",
    status: "Working Paper, 2026",
    url: "https://github.com/sagorsenanupam",
  },
  {
    title: "When Domain-Specific Pretraining Does Not Help: Ultrasound Foundation Models",
    authors: "M. F. T. Sami, J. Dhar, K. Rahman, Anupam Sen Sagor, D. K. Saha",
    detail: "Critical analysis of domain-specific pretraining efficacy for ultrasound medical imaging.",
    status: "In Prep, 2026",
    url: null,
  },
  {
    title: "Grounded Vision-Language Framework for Radiology Report Generation",
    authors: "I. Ahmed, D. Chowdhury, Anupam Sen Sagor, A. A. Z. Rafi",
    detail: "Vision-language grounding approach for automated clinical radiology report generation.",
    status: "In Prep, 2026",
    url: null,
  },
];

export function Achievements() {
  return (
    <section id="publications" className="py-16 md:py-28 px-4 sm:px-6 relative">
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

        {/* Working Papers */}
        <div className="mb-12">
          <h3 className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
            <span className="text-terminal">▸</span> working papers &amp; in prep
          </h3>
          <div className="space-y-3">
            {workingPapers.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className="terminal-card rounded-md p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-foreground leading-snug">{p.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{p.authors}</p>
                    <p className="text-xs text-muted-foreground/70 mt-2 leading-relaxed">{p.detail}</p>
                  </div>
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0">
                    <span className="text-[10px] px-2 py-0.5 border border-amber/40 text-amber rounded-sm whitespace-nowrap">
                      {p.status}
                    </span>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-terminal hover:underline flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        GitHub <ExternalLink className="h-3 w-3 inline-block" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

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
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-2 mb-1">
                    <h4 className="text-base sm:text-lg font-bold text-foreground">{e.school}</h4>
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
