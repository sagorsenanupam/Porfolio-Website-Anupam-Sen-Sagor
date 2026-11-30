import { motion } from "motion/react";

export function SectionHeader({ index, title, command }: { index: string; title: string; command: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-10"
    >
      <div className="text-xs text-muted-foreground mb-2 break-words">
        <span className="text-terminal">$</span> {command}
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight flex flex-wrap items-baseline gap-x-3 gap-y-1 md:gap-4">
        <span className="text-terminal/60 text-lg sm:text-xl md:text-2xl">{index}.</span>
        <span className="text-foreground">{title}</span>
        <span className="flex-1 h-px bg-border ml-4 hidden md:block" />
      </h2>
    </motion.div>
  );
}
