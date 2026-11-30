import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    key: "ai_ml",
    icon: "🧠",
    title: "AI & Machine Learning",
    items: ["Computer Vision", "NLP", "Generative AI", "Explainable AI (XAI)", "Agentic AI", "Vision-Language Models"],
  },
  {
    key: "languages",
    icon: "{ }",
    title: "Programming Languages",
    items: ["Python", "JavaScript (ES6+)", "TypeScript", "C", "PHP", "SQL"],
  },
  {
    key: "web",
    icon: "</>",
    title: "Web & Full-Stack",
    items: ["MERN Stack", "React.js", "Next.js", "Node.js", "Express.js", "RESTful APIs", "Tailwind CSS", "Laravel"],
  },
  {
    key: "robotics",
    icon: "⚙",
    title: "Autonomous Systems",
    items: ["Agentic AI", "Autonomous Control", "Hardware-Software Integration"],
  },
  {
    key: "data",
    icon: "▦",
    title: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    key: "tools",
    icon: "⌘",
    title: "Tools & Environments",
    items: ["Linux Mint", "Git / GitHub", "Docker", "Postman", "Model Debugging", "Adobe Illustrator", "Canva"],
  },
];

const marquee = [
  "Python", "TypeScript", "React", "Next.js", "Node.js", "Express.js",
  "MongoDB", "PostgreSQL", "MySQL", "PyTorch", "Docker", "Tailwind CSS",
  "Computer Vision", "NLP", "GenAI", "XAI", "Linux", "Git",
];

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="04" title="tech_stack" command="ls -la ~/skills" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g, i) => (
            <motion.div
              key={g.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="group terminal-card rounded-md p-5 relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 text-7xl text-terminal/5 group-hover:text-terminal/15 transition-colors font-bold select-none">
                {g.icon}
              </div>
              <div className="relative">
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2">
                  /{g.key}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-4">{g.title}</h3>
                <ul className="space-y-1.5 text-sm">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                      <span className="text-terminal text-xs">→</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-14 md:mt-20 overflow-hidden border-y border-border py-5 md:py-6 relative">
        <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex marquee-track gap-8 md:gap-12 whitespace-nowrap">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="text-xl sm:text-2xl md:text-3xl font-bold text-muted-foreground/40 hover:text-terminal transition-colors">
              {t} <span className="text-terminal/40 mx-3 md:mx-4">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
