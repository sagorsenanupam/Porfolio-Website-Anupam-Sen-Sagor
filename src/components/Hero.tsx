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

      <div className="relative max-w-6xl mx-auto px-6 w-full">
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
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
        >
          <span className="text-foreground">Anupam</span>
          <br />
          <span className="text-terminal glow-terminal">Sen Sagor</span>
          <span className="text-amber glow-amber">.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="mt-8 text-lg md:text-2xl text-muted-foreground"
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

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-6 text-xs text-muted-foreground hidden md:flex items-center gap-2"
        >
          <span className="h-px w-12 bg-border" />
          scroll to continue
        </motion.div>
      </div>
    </section>
  );
}
