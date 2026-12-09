"use client";

import { motion } from "motion/react";
import { FileText, Terminal } from "lucide-react";
import { useState } from "react";
import { TypingCommand } from "./ui/typing-command";
import { Experience } from "./ui/experience";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { WindowFrame } from "@/components/ui/window-frame";
import {
  actionReveal,
  appleEase,
  copyReveal,
  headingReveal,
  introContainer,
  panelReveal,
  panelTransition,
  sectionViewport,
  smoothSpring,
  terminalLabel,
} from "@/lib/motion";

export function ExperienceSection() {
  const [commandStarted, setCommandStarted] = useState(false);

  const entryReveal = {
    hidden: { opacity: 0, y: 40, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.64,
        ease: appleEase,
        opacity: { duration: 0.48, ease: "easeOut" },
      },
    },
  };

  const experiences = [
    {
      date: "2024 - Present",
      title: "Integration Developer",
      subTitle: "Software Engineering & Enterprise Systems",
      org: "St. Norbert College",
      orgUrl: "https://www.snc.edu",
      bullets: [
        "Proposed, architected, and developed a centralized enterprise API platform using Java 21, Spring Boot, PostgreSQL, and Redis, standardizing secure data access and promoting service reuse across enterprise applications.",
        "Implemented cloud-native infrastructure using RKE2 Kubernetes and Argo CD, enabling environment isolation, declarative deployments, and automated application lifecycle management.",
        "Established GitHub-based engineering workflows, including branch protection, pull requests, environment approvals, scheduled automation, and CI/CD pipelines with automated testing, vulnerability scanning, and deployment validation.",
        "Delivered 25+ integrations within a 500+ integration ecosystem, automating business-critical workflows across HR, payroll, finance, benefits, and academic operations.",
        "Developed and maintained production Workday integrations using Studio, EIBs, Core Connectors, REST/SOAP web services, and XML/XSLT transformations.",
        "Administered Workday enterprise security and secured application services through authentication, authorization, security auditing, and centralized secrets management.",
        "Strengthened production reliability through integration monitoring, root-cause analysis, systematic debugging, data validation, error handling, and recovery mechanisms.",
      ],
      tags: [
        "Java",
        "Spring Boot",
        "Kubernetes",
        "Argo CD",
        "Workday",
        "Constituo",
        "PostgreSQL",
        "Redis",
        "Okta",
      ],
      domains: [
        "Human Resources",
        "Payroll",
        "Finance",
        "Benefits",
        "Student Information Systems",
        "Academic Operations",
        "Institutional Technology Services",
      ],
    },
    {
      date: "Founded 2023",
      title: "Founder & Software Engineer",
      subTitle: "Entrepreneurship & Independent Development",
      org: "KolsTEK",
      bullets: [
        "Founded a software agency focused on tailored websites and AI-integrated solutions for prospective small and medium-sized businesses.",
        "Managed lead generation, market research, personalized cold email outreach, and automated drip campaigns independently.",
        "Audited prospective clients' websites for usability, search visibility, performance, and conversion opportunities; created tailored redesign concepts in Figma.",
        "Produced personalized video analyses to explain technical findings, design recommendations, and potential business improvements to prospective clients.",
      ],
      tags: [
        "Figma",
        "Website Audits",
        "Marketing Automation",
        "SEO",
        "Business Development",
      ],
    },
    {
      date: "2020 - 2023",
      title: "Software Engineer",
      subTitle: "Full Stack",
      org: "Envano",
      orgUrl: "https://www.envano.com",
      bullets: [
        "Architected and developed a reusable website framework and component library that reduced typical project staffing requirements from three developers to one, accelerating delivery and improving engineering efficiency.",
        "Built custom full-stack applications, responsive user interfaces, and backend APIs for e-commerce platforms and multi-location businesses.",
        "Integrated third-party APIs, content management systems, and commerce platforms to support complex application requirements.",
        "Optimized application architecture and backend services to improve performance, maintainability, and scalability.",
      ],
      tags: ["Node.js", "TypeScript", "React", "Backend Services", "CMS"],
    },
    {
      date: "2020",
      title: "Software Engineer",
      subTitle: "Backend | Contract via Revature",
      org: "Cognizant",
      orgUrl: "https://www.cognizant.com",
      bullets: [
        "Selected for an enterprise consulting engagement with Cognizant, completing client onboarding and technical deployment readiness.",
      ],
      tags: ["Java", "Backend Development", "Enterprise Consulting"],
    },
    {
      date: "2019 - 2020",
      title: "Software Engineer",
      subTitle: "Full Stack",
      org: "Revature",
      orgUrl: "https://www.revature.com",
      bullets: [
        "Led an agile product research and development training project as Scrum Master, designing business workflows, coordinating sprints, configuring data transformations, and developing test cases.",
        "Developed a full-stack social networking application using Java, Spring MVC, Hibernate, and Angular, incorporating REST APIs, reactive components, AWS RDS, and S3.",
        "Engineered an expense reimbursement application using Java, JDBC, Oracle, and JavaScript, implementing the DAO design pattern, asynchronous communication, and role-based approval workflows.",
      ],
      tags: ["Java", "Spring Framework", "Angular", "Node.js", "Agile"],
    },
    {
      date: "2011 - 2015",
      title: "Bachelor of Science",
      subTitle: "Computer Science | Minor in Business (AACSB Accredited)",
      org: "University of Wisconsin-River Falls",
      orgUrl: "https://www.uwrf.edu",
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 sm:py-32 px-4 sm:px-6 overflow-x-clip"
    >
      <div className="max-w-4xl mx-auto w-full min-w-0">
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
            className="mb-12"
          >
            <motion.div
              variants={terminalLabel}
              className="flex items-center gap-2 text-sm font-mono text-[var(--accent-green)] mb-2"
            >
              <Terminal className="w-4 h-4" />

              <span>$</span>

              <TypingCommand
                command="tail -f /var/log/impact.log"
                active={commandStarted}
                speed={28}
                className="text-[var(--accent-green)]"
              />
            </motion.div>

            <motion.h2
              variants={headingReveal}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            >
              <EncryptedText
                text="Engineering Impact"
                encryptedClassName="text-muted-foreground"
                revealedClassName="text-foreground"
              />
            </motion.h2>

            <motion.p
              variants={copyReveal}
              className="text-muted-foreground text-lg"
            >
              Professional experience spanning application development,
              enterprise integrations, cloud-native architecture, security, and
              automation. My work includes 25+ integrations delivered within a
              500+ integration ecosystem and a reusable framework that reduced
              typical project staffing from three developers to one.
            </motion.p>

            <motion.a
              variants={actionReveal}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ y: -1, scale: 0.99 }}
              transition={smoothSpring}
              href="https://files.kylekolstad.com/portfolio/resume/Kyle_Kolstad_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent-indigo)] text-white rounded-lg text-sm font-medium shadow-lg shadow-[var(--glow-indigo)]"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </motion.a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={panelReveal}
            transition={{ ...panelTransition, delay: 0, duration: 0.64 }}
          >
            <WindowFrame variant="terminal" title="impact.log">
              <motion.div className="p-6 md:p-8 space-y-12">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={entryReveal}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Experience
                      date={exp.date}
                      title={exp.title}
                      org={exp.org}
                      orgUrl={exp.orgUrl}
                      bullets={exp.bullets}
                      tags={exp.tags}
                      subTitle={exp.subTitle}
                      domains={exp.domains}
                    />
                  </motion.div>
                ))}
              </motion.div>
              {/* Simple Log Footer */}
              <div className="bg-muted/10 border-t border-border px-6 py-4 flex items-center gap-2 text-muted-foreground text-xs">
                <motion.span
                  className="text-teal-500"
                  whileInView={{ opacity: [0.35, 1, 0.35] }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                >
                  _
                </motion.span>
                <span>Waiting for new log entries...</span>
              </div>
            </WindowFrame>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
