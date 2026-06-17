export function HeroSection() {
  return (
    <section className="relative mb-12 overflow-hidden rounded-xl border border-pcr-outline-variant bg-white p-8 shadow-sm md:p-12">
      <div className="relative z-10 flex flex-col items-end justify-between gap-6 md:flex-row">
        <div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground md:text-[40px] md:leading-[48px]">
            Professional Certification Reminder
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-pcr-on-surface-variant">
            Manage and monitor your professional credentials with precision.
            Automated reminders and centralized compliance tracking for the
            modern professional.
          </p>
        </div>
        <div className="max-w-sm rounded border border-pcr-outline-variant bg-white/80 p-6 text-right backdrop-blur-md">
          <blockquote className="mb-2 text-base italic text-primary">
            &ldquo;As each has received a gift, use it to serve one another, as
            good stewards of God&apos;s varied grace.&rdquo;
          </blockquote>
          <cite className="font-mono text-xs text-pcr-on-surface-variant opacity-70">
            — 1 Peter 4:10
          </cite>
        </div>
      </div>
    </section>
  );
}
