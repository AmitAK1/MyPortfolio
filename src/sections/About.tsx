"use client";

import { motion } from "framer-motion";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { about } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.heading}
          description="A quick look at what I work on and how I think about building AI."
        />

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4 rounded-3xl border border-border/60 bg-gradient-to-br from-muted/60 via-background/60 to-background/40 p-6 shadow-glow-soft lg:p-8"
          >
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-foreground/75 sm:text-base">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1"
          >
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border/60 bg-card/60 p-5"
              >
                <p className="font-heading text-2xl font-semibold text-gradient">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
