const jobs = [
  {
    company: "Prosperix",
    role: "Senior Software Engineer",
    period: "April 2023 - Present",
    bullets: [
      "Led frontend development of a Billing & Invoicing system generating invoices from timesheets for enterprise customers, supporting ~8-10K invoices/month.",
      "Led frontend state architecture for real-time invoice editing flows using TanStack React Query with localized resilient state.",
      "Integrated Elasticsearch for cross-service data resolution and improved dependent entity sync performance.",
      "Migrated the platform to a modular SaaS architecture with TypeScript and Tailwind, improving scalability.",
      "Mentored junior engineers and upheld engineering best practices through code reviews.",
    ],
  },
  {
    company: "Paytm",
    role: "Software Engineer",
    period: "Jan 2022 - Apr 2023",
    bullets: [
      "Delivered high-traffic features for Paytm Movies and Insurance using Next.js and Redux, serving millions of users.",
      "Designed interactive UI components and dynamic filters, improving user engagement and conversion.",
      "Implemented unit tests and enforced SonarQube quality gates for maintainable, production-ready code.",
    ],
  },
  {
    company: "Crowdstaffing",
    role: "Frontend Engineer",
    period: "Aug 2020 - Jan 2022",
    bullets: [
      "Built enterprise-grade modules (Tasks, Reminders, Calendar) supporting multi-timezone scheduling.",
      "Developed a custom WYSIWYG editor and multi-step form validation engine.",
      "Implemented reusable hooks and context-based architecture for scalability.",
    ],
  },
  {
    company: "Acrivision Technologies",
    role: "Associate Software Engineer",
    period: "Oct 2019 - May 2020",
    bullets: [
      "Developed transport asset management dashboards using React and TypeScript.",
      "Created modular visual analytics components integrated with Redux and AmCharts.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
          Experience
        </h2>
        <h3 className="mb-10 text-3xl font-bold">Where I&apos;ve worked</h3>
        <div className="relative space-y-12 border-l-2 border-border pl-8">
          {jobs.map((job) => (
            <div key={job.company} className="relative">
              <div className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-primary bg-background" />
              <p className="mb-1 font-mono text-xs text-muted">{job.period}</p>
              <h4 className="text-lg font-semibold">{job.role}</h4>
              <p className="mb-3 text-sm font-medium text-primary">
                {job.company}
              </p>
              <ul className="space-y-2">
                {job.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed text-muted before:mr-2 before:text-primary before:content-['->']"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
