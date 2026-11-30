import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { TerminalWindow, Prompt } from "./Terminal";

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeader index="07" title="get_in_touch" command="./contact.sh --init" />

        <TerminalWindow title="contact.sh — bash">
          <div className="space-y-3 text-xs sm:text-sm md:text-base">
            <Prompt>./contact.sh --init</Prompt>
            <p className="text-muted-foreground pl-2 sm:pl-4">
              <span className="text-terminal">›</span> Initialising secure channel...
            </p>
            <p className="text-muted-foreground pl-2 sm:pl-4">
              <span className="text-terminal">›</span> Handshake complete.
            </p>
            <Prompt>echo "Let's build something together."</Prompt>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground pt-4 pl-2 sm:pl-4"
            >
              Let's build something{" "}
              <span className="text-terminal glow-terminal">together.</span>
            </motion.h2>

            <div className="pt-6 pl-2 sm:pl-4 grid sm:grid-cols-2 gap-3">
              {[
                { label: "email", value: "senanupam10@gmail.com", href: "mailto:senanupam10@gmail.com" },
                { label: "phone", value: "+880 1797 223939", href: "tel:+8801797223939" },
                { label: "github", value: "@anupamsensagor", href: "https://github.com/sagorsenanupam" },
                { label: "linkedin", value: "@anupamsensagor", href: "https://linkedin.com/in/anupam-sen-sagor" },
              ].map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center justify-between gap-3 px-3 sm:px-4 py-3 border border-border rounded-sm hover:border-terminal hover:bg-terminal/5 transition-all min-w-0"
                >
                  <span className="text-[11px] sm:text-xs text-muted-foreground uppercase tracking-widest shrink-0">
                    {c.label}
                  </span>
                  <span className="text-xs sm:text-sm text-foreground group-hover:text-terminal transition-colors truncate min-w-0">
                    {c.value} <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="pt-6 pl-2 sm:pl-4">
              <Prompt path="~">
                <span className="text-muted-foreground">based in</span>{" "}
                <span className="text-amber">Dhaka, Bangladesh</span>
                <span className="caret" />
              </Prompt>
            </div>
          </div>
        </TerminalWindow>

        <footer className="mt-16 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          <p>
            <span className="text-terminal">$</span> built with{" "}
            <span className="text-foreground">React</span> +{" "}
            <span className="text-foreground">TanStack Start</span> +{" "}
            <span className="text-amber">motion</span>
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} Anupam Sen Sagor — All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
