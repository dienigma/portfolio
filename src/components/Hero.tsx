export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-20">
      <div className="max-w-3xl text-center">
        <p className="mb-4 font-mono text-sm text-primary">Hi, my name is</p>
        <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
          Chinmay Joshi
        </h1>
        <h2 className="mb-6 text-2xl font-semibold text-muted sm:text-3xl">
          Senior Frontend / Full-Stack Engineer
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted">
          I build scalable, performant, and user-friendly web applications.
          5+ years of experience with React, Next.js, TypeScript, and Node.js
          across SaaS and B2B platforms.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="#experience"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            View My Work
          </a>
          <a
            href="mailto:joshi.chinmay09@gmail.com"
            className="rounded-lg border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
