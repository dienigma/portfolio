export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
          Contact
        </h2>
        <h3 className="mb-6 text-3xl font-bold">Get in touch</h3>
        <p className="mb-10 text-muted leading-relaxed">
          I&apos;m currently open to new opportunities. Whether you have a
          question or just want to say hi, feel free to reach out.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="mailto:joshi.chinmay09@gmail.com"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Say Hello
          </a>
          <a
            href="https://github.com/dienigma"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-card-hover"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
