
"use client";

import { motion } from "motion/react";
import {
  Mail,
  Linkedin,
  Github,
  Terminal as TerminalIcon,
} from "lucide-react";
import { useState } from "react";
import { TypingCommand } from "./ui/typing-command";
import { Terminal } from "@/components/ui/terminal";
import { EncryptedText } from "@/components/ui/encrypted-text";
import {
  actionReveal,
  copyReveal,
  headingReveal,
  introContainer,
  panelReveal,
  panelTransition,
  sectionViewport,
  smoothSpring,
  terminalLabel,
} from "@/lib/motion";

export function ContactSection() {
  const [commandStarted, setCommandStarted] = useState(false);

  return (
    <section
      id="contact"
      className="relative isolate py-20 sm:py-28 lg:py-32 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center w-full min-w-0">
        <motion.div
          viewport={sectionViewport}
          onViewportEnter={() => {
            setCommandStarted(true);
          }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={introContainer()}
          >
            {/* Section Terminal Label */}
            <motion.div
              variants={terminalLabel}
              className="mb-4 flex justify-center"
            >
              <div className="flex items-center gap-2 text-sm font-mono text-[var(--accent-green)]">
                <TerminalIcon className="w-4 h-4 shrink-0" />

                <span>$</span>

                <TypingCommand
                  command="contact --connect"
                  active={commandStarted}
                  speed={28}
                  className="text-[var(--accent-green)]"
                />
              </div>
            </motion.div>

            {/* Section Heading */}
            <motion.h2
              variants={headingReveal}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 sm:mb-6 leading-tight tracking-tight"
            >
              <span>Let's build </span>

              <EncryptedText
                text="something useful"
                startDelayMs={420}
                revealDelayMs={44}
                flipDelayMs={56}
                encryptedClassName="text-muted-foreground"
                revealedClassName="text-[var(--accent-indigo)]"
              />
            </motion.h2>

            {/* Introduction */}
            <motion.p
              variants={copyReveal}
              className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto"
            >
              I'm interested in opportunities to solve complex engineering
              challenges, build meaningful software, and take ownership of
              systems from concept through production. If you're building
              something meaningful, I'd welcome the opportunity to connect.
            </motion.p>

            {/* Contact Actions */}
            <motion.div
              variants={actionReveal}
              className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-14 max-w-sm sm:max-w-none mx-auto"
            >
              <motion.a
                href="mailto:kylekolstad@gmail.com"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ y: -1, scale: 0.99 }}
                transition={smoothSpring}
                className="w-full sm:w-auto min-h-12 justify-center px-6 py-3 bg-[var(--accent-indigo)] text-white rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-[var(--glow-indigo)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-indigo)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <Mail className="w-4 h-4 shrink-0" />
                Get in Touch
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/kylekolstad"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ y: -1, scale: 0.99 }}
                transition={smoothSpring}
                className="w-full sm:w-auto min-h-12 justify-center px-6 py-3 border border-border hover:border-[var(--accent-indigo)] rounded-lg font-medium flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-indigo)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                LinkedIn
              </motion.a>

              <motion.a
                href="https://github.com/kylekolstad"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ y: -1, scale: 0.99 }}
                transition={smoothSpring}
                className="w-full sm:w-auto min-h-12 justify-center px-6 py-3 border border-border hover:border-[var(--accent-indigo)] rounded-lg font-medium flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-indigo)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <Github className="w-4 h-4 shrink-0" />
                GitHub
              </motion.a>
            </motion.div>

            {/* Contact Terminal Window */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewport}
              variants={panelReveal}
              transition={{ ...panelTransition, delay: 0.24 }}
              className="w-full max-w-2xl mx-auto text-left font-mono text-xs sm:text-sm min-w-0"
            >
              <Terminal
                title="Availability"
                username="kyle@portfolio"
                runtimeEnvironment="bash"
                className="max-w-none"
                contentClassName="overflow-y-auto whitespace-pre-wrap break-words"
                commands={["contact --availability"]}
                outputs={{
                  0: [
                    "status: Open to new opportunities",
                    "location: Green Bay, WI",
                    "work_model: Remote, Hybrid, On-site",
                    "relocation: Open to relocation",
                    "",
                    "interests:",
                    "  - Software Engineering",
                    "  - Backend & Distributed Systems",
                    "  - Enterprise Integration & Architecture",
                    "  - Applied AI",
                  ],
                }}
                typingSpeed={18}
                delayBetweenCommands={280}
                initialDelay={140}
                enableSound={false}
                waitForEntrance={false}
                entranceDelay={0}
                reserveFinalHeight
                maxReservedHeightVh={48}
                fitContent
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
