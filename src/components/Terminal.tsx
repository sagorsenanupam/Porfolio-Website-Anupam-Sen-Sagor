import { motion } from "motion/react";
import type { ReactNode } from "react";

export function TerminalWindow({
  title = "anupam@portfolio: ~",
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`terminal-card rounded-md overflow-hidden relative ${className}`}
    >
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-secondary/40">
        <span className="h-3 w-3 rounded-full bg-destructive/80" />
        <span className="h-3 w-3 rounded-full bg-amber/80" />
        <span className="h-3 w-3 rounded-full bg-terminal/80" />
        <span className="ml-3 text-xs text-muted-foreground tracking-wide">{title}</span>
      </div>
      <div className="p-4 sm:p-6 md:p-8 relative scanlines">{children}</div>
    </motion.div>
  );
}

export function Prompt({ children, user = "anupam", host = "portfolio", path = "~" }: {
  children?: ReactNode; user?: string; host?: string; path?: string;
}) {
  return (
    <div className="text-xs md:text-sm">
      <span className="text-terminal">{user}@{host}</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-cyan">{path}</span>
      <span className="text-muted-foreground">$ </span>
      <span className="text-foreground">{children}</span>
    </div>
  );
}
