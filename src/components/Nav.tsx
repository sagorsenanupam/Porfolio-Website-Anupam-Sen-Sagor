import { motion } from "motion/react";

const links = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#publications", label: "publications" },
  { href: "#leadership", label: "leadership" },
  { href: "#contact", label: "contact" },
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60"
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="text-terminal glow-terminal">▸</span>
          <span className="text-sm tracking-wider">
            <span className="text-muted-foreground">~/</span>
            <span className="text-foreground group-hover:text-terminal transition-colors">anupam</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-xs">
          {links.map((l, i) => (
            <a key={l.href} href={l.href}
              className="text-muted-foreground hover:text-terminal transition-colors relative"
            >
              <span className="text-terminal/60 mr-1">0{i + 1}.</span>{l.label}
            </a>
          ))}
        </nav>
        <a href="#contact"
          className="text-xs px-3 py-1.5 border border-terminal/50 text-terminal rounded-sm hover:bg-terminal/10 transition-colors"
        >
          ./hire_me.sh
        </a>
      </div>
    </motion.header>
  );
}
