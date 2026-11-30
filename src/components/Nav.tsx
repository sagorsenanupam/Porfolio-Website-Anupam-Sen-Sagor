import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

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
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2 group shrink-0">
          <span className="text-terminal glow-terminal">▸</span>
          <span className="text-sm tracking-wider">
            <span className="text-muted-foreground">~/</span>
            <span className="text-foreground group-hover:text-terminal transition-colors">anupam</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-xs">
          {links.map((l, i) => (
            <a key={l.href} href={l.href}
              className="text-muted-foreground hover:text-terminal transition-colors relative"
            >
              <span className="text-terminal/60 mr-1">0{i + 1}.</span>{l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact"
            className="text-xs px-2.5 sm:px-3 py-1.5 border border-terminal/50 text-terminal rounded-sm hover:bg-terminal/10 transition-colors whitespace-nowrap"
          >
            ./hire_me.sh
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="md:hidden p-1.5 border border-border rounded-sm text-muted-foreground hover:text-terminal hover:border-terminal/50 transition-colors"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1 text-xs">
              {links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-2 px-2 rounded-sm text-muted-foreground hover:text-terminal hover:bg-terminal/5 transition-colors flex items-center gap-2"
                >
                  <span className="text-terminal/60">0{i + 1}.</span>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
