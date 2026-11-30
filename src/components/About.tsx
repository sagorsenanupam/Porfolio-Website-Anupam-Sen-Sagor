import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { TerminalWindow } from "./Terminal";

const stats = [
  { k: "CGPA", v: "3.62" },
  { k: "Years_Coding", v: "5+" },
  { k: "Internships", v: "5" },
  { k: "Publications", v: "1" },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="01" title="about_me" command="cat profile.md" />

        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-3">
            <TerminalWindow title="profile.md — vim">
              <div className="space-y-4 text-sm md:text-[15px] text-muted-foreground leading-relaxed font-mono">
                <p>
                  <span className="text-magenta">#</span>{" "}
                  <span className="text-foreground">Hello, precious viewer.</span>
                </p>
                <p>
                  I'm Anupam — a Computer Science undergrad at{" "}
                  <span className="text-terminal">BRAC University</span>, currently
                  diving deep into <span className="text-amber">Explainable AI</span>,{" "}
                  <span className="text-amber">Computer Vision</span> and{" "}
                  <span className="text-amber">Generative AI</span> as a research intern
                  at ELITE Research Lab LLC.
                </p>
                <p>
                  My commitment to continuous learning and adaptability keeps me at the
                  forefront of my field. I aim to contribute my skills and enthusiasm
                  to build systems that are <span className="text-cyan">transparent</span>,{" "}
                  <span className="text-cyan">impactful</span>, and{" "}
                  <span className="text-cyan">user-centric</span>.
                </p>
                <p className="pt-3 border-t border-border/60">
                  <span className="text-terminal">▸</span>{" "}
                  Currently shipping research on{" "}
                  <a
                    href="https://www.sciencedirect.com/science/article/pii/S1877050926015103?via%3Dihub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline decoration-terminal/50 hover:decoration-terminal hover:text-terminal transition-colors"
                  >
                    Climate Pattern Shift Index
                  </a>{" "}
                  — accepted at FTNCT-08, Procedia Computer Science.
                </p>
              </div>
            </TerminalWindow>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="terminal-card rounded-md p-5 group"
              >
                <div className="text-3xl md:text-4xl font-bold text-terminal glow-terminal group-hover:scale-110 transition-transform origin-left">
                  {s.v}
                </div>
                <div className="mt-2 text-[11px] text-muted-foreground uppercase tracking-widest">
                  {s.k}
                </div>
              </motion.div>
            ))}
            <div className="col-span-2 terminal-card rounded-md p-5">
              <div className="text-xs text-muted-foreground mb-2">// languages_spoken</div>
              <div className="flex flex-wrap gap-2 text-xs">
                {["Bangla", "English", "Hindi"].map((l) => (
                  <span key={l} className="px-2 py-1 border border-border rounded-sm">{l}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
