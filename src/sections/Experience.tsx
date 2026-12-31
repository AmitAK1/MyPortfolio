import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Experience"
          description="Internships in AI search, backend engineering, and applied ML."
        />
        <div className="space-y-6">
          {experience.map((item) => (
            <article
              key={`${item.organization}-${item.period}`}
              className="rounded-2xl border border-border/60 bg-muted/60 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-heading text-xl font-semibold">{item.role}</h3>
                  <p className="text-sm text-foreground/70">{item.organization}</p>
                </div>
                <span className="text-sm text-foreground/60">{item.period}</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-foreground/75">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
