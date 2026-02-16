const projects = [
  {
    title: "Lumin Crest LLP",
    tag: "Freelance",
    url: "https://www.lumincrest.com",
    description:
      "Designed & developed a responsive finance startup website with Next.js and Tailwind CSS. Optimized SEO & static generation, achieving 95+ Lighthouse score, TTFB <200ms, and sub-1.5s load times. Increased inbound leads by ~30% within 3 months.",
    tech: ["Next.js", "Tailwind CSS", "SEO", "Static Generation"],
  },
  {
    title: "Tribexa.io",
    tag: "Side Project",
    url: "https://tribexa.io",
    description:
      "Full-stack expense tracking application with secure authentication, multi-account management, categorized expenses, trip-based organization, and real-time transaction tracking. Built with a focus on clean architecture and server-actions-based API design.",
    tech: [
      "Next.js 15",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Lucia Auth",
      "Tailwind CSS",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-card py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
          Projects
        </h2>
        <h3 className="mb-10 text-3xl font-bold">Things I&apos;ve built</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border p-6 transition-colors hover:bg-card-hover"
            >
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs font-medium text-primary">
                  {project.tag}
                </span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
