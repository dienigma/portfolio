const skillGroups = [
  {
    category: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "React Query",
      "Redux",
      "GraphQL",
      "Zod",
      "React Hook Form",
    ],
  },
  {
    category: "UI & Styling",
    skills: [
      "Tailwind CSS",
      "Styled Components",
      "Responsive Design",
      "Accessible UI",
    ],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "NestJS", "REST APIs", "GraphQL APIs"],
  },
  {
    category: "Tooling & DevOps",
    skills: ["Docker", "Storybook", "GitHub Actions", "CI/CD", "Agile"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-card py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
          Skills
        </h2>
        <h3 className="mb-10 text-3xl font-bold">Technologies I work with</h3>
        <div className="grid gap-8 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h4 className="mb-3 font-semibold">{group.category}</h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
