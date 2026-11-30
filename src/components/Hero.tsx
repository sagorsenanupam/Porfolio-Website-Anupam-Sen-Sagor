import { motion } from "motion/react";
import { useEffect, useState } from "react";

const roles = [
  "AI Researcher",
  "Full-Stack Developer",
  "Computer Vision Engineer",
  "MERN Stack Builder",
  "CS Undergraduate @ BRACU",
];

function useTypewriter(words: string[], speed = 70, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i];
    if (!del && text === word) {
      const t = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(t);
    }
    if (del && text === "") {
      setDel(false);
      setI((p) => (p + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setText((prev) => del ? prev.slice(0, -1) : word.slice(0, prev.length + 1));
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

export function Hero() {
  const typed = useTypewriter(roles);
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-terminal text-sm mb-6"
          >
            <span className="text-muted-foreground">$</span> whoami<span className="caret" />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
          >
            <span className="text-foreground">Anupam</span>
            <br />
            <span className="text-terminal glow-terminal">Sen Sagor</span>
            <span className="text-amber glow-amber">.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            className="mt-6 sm:mt-8 text-base sm:text-lg md:text-2xl text-muted-foreground break-words"
          >
            <span className="text-cyan">const</span>{" "}
            <span className="text-amber">role</span>{" "}
            <span className="text-muted-foreground">=</span>{" "}
            <span className="text-foreground">"{typed}"</span>
            <span className="text-terminal animate-pulse">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            className="mt-8 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed"
          >
            <span className="text-terminal">/* </span>
            Computer Science undergrad at BRAC University exploring the frontiers of
            Explainable AI, Computer Vision and Generative systems — while shipping
            full-stack interfaces on the MERN stack.
            <span className="text-terminal"> */</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#experience"
              className="group px-5 py-2.5 bg-terminal text-primary-foreground text-sm rounded-sm hover:bg-terminal/90 transition-all"
            >
              <span className="text-primary-foreground/60">▸</span> cat experience.log
            </a>
            <a href="#contact"
              className="px-5 py-2.5 border border-border text-foreground text-sm rounded-sm hover:border-terminal hover:text-terminal transition-all"
            >
              ssh contact@anupam
            </a>
          </motion.div>
        </div>

        {/* Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          {/* Ambient glow behind frame */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-terminal/15 via-cyan/5 to-amber/15 blur-2xl rounded-full opacity-70 pointer-events-none" />

          <div className="terminal-card rounded-md overflow-hidden relative group border border-border/80 hover:border-terminal/60 transition-colors">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/50">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-terminal/80" />
                <span className="ml-2 text-[11px] text-muted-foreground font-mono tracking-wide">
                  ~/avatar.jpg
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-terminal">
                <span className="h-1.5 w-1.5 rounded-full bg-terminal animate-pulse" />
                ONLINE
              </div>
            </div>

            {/* Image Container with HUD details */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary/30 scanlines">
              <img
                src="/anupam.jpg"
                alt="Anupam Sen Sagor"
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />

              {/* Subtle bottom gradient for telemetry readability */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/70 to-transparent pointer-events-none" />

              {/* HUD Corner Brackets */}
              <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-terminal/70 pointer-events-none" />
              <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-terminal/70 pointer-events-none" />
              <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-terminal/70 pointer-events-none" />
              <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-terminal/70 pointer-events-none" />

              {/* Top-left coordinate badge */}
              <div className="absolute top-4 left-5 px-2 py-0.5 rounded-sm bg-background/75 backdrop-blur-md border border-border/80 text-[10px] font-mono text-muted-foreground">
                23.8103° N, 90.4125° E
              </div>

              {/* Bottom identity overlay */}
              <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-2 font-mono">
                <div>
                  <div className="text-[10px] text-terminal uppercase tracking-widest">
                    // subject_id
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    Anupam Sen Sagor
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-sm bg-terminal/15 border border-terminal/40 text-terminal">
                  BRACU CSE
                </span>
              </div>
            </div>

            {/* System Specs Footer */}
            <div className="px-4 py-3 border-t border-border bg-card/80 text-[11px] font-mono space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-muted-foreground">
                <span className="shrink-0"><span className="text-terminal">❯</span> role:</span>
                <span className="text-foreground text-right">AI Researcher &amp; Full-Stack</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-muted-foreground">
                <span className="shrink-0"><span className="text-terminal">❯</span> lab:</span>
                <span className="text-amber text-right">ELITE Research Lab LLC</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-muted-foreground">
                <span className="shrink-0"><span className="text-terminal">❯</span> focus:</span>
                <span className="text-cyan text-right">XAI · CV · GenAI · MERN</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
          className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground lg:col-span-12 mt-4"
        >
          <span className="h-px w-12 bg-border" />
          scroll to continue
        </motion.div>
      </div>
    </section>
  );
}
