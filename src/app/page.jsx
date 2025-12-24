import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar />

      {/* Background gradients */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="absolute right-[-8rem] top-48 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-[-16rem] h-96 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
      </div>

      <main className="mx-auto flex max-w-6xl flex-col px-4 pt-24 pb-20 lg:px-0 lg:pt-28">
        {/* HERO */}
        <section id="home" className="relative py-10 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
            {/* Left */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-sky-500/40 bg-slate-950/80 px-3 py-1 text-[11px] text-sky-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Small team, production focus</span>
                <span className="hidden text-slate-400 sm:inline">
                  Web · Mobile · Backend · DevOps
                </span>
              </div>

              <div>
                <p className="section-heading">Sysral Software Studio</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  We build real products with{" "}
                  <span className="text-sky-400">
                    Next.js, Flutter &amp; Python
                  </span>
                  .
                </h1>
              </div>

              <p className="max-w-xl text-sm leading-relaxed text-slate-300/95 sm:text-base">
                Three engineers, one studio. Sysral ships modern web apps,
                mobile apps, and backend systems — from first idea to deployed,
                monitored, and maintained product.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#contact" className="btn-primary">
                  Talk to the founders
                </a>
                <a href="#projects" className="btn-secondary">
                  See example projects
                </a>
              </div>

              <dl className="grid max-w-xl gap-4 text-xs text-slate-300/90 sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-slate-100">What we do</dt>
                  <dd>Product MVPs, SaaS, dashboards, internal tools</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-100">Stack</dt>
                  <dd>Next.js · Flutter · Python · Postgres</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-100">
                    How we work
                  </dt>
                  <dd>Strategy → Design → Build → Launch → Support</dd>
                </div>
              </dl>
            </div>

            {/* Right side: glass stats */}
            <div className="glass-panel border border-slate-800/80 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.95)]">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-300/90">
                <span className="badge border-sky-500/50 bg-sky-950/40 text-sky-100">
                  Web · Mobile · Backend
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
                  Sysral Studio
                </span>
              </div>

              <div className="mt-4 grid gap-3 text-xs text-slate-200 sm:grid-cols-2">
                <div className="card p-4">
                  <p className="text-[11px] text-slate-400">
                    Time to first version
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-50">
                    4–8 weeks
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    For focused MVPs with a clear scope.
                  </p>
                </div>

                <div className="card p-4">
                  <p className="text-[11px] text-slate-400">
                    Code you can own
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-50">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Clean, documented repositories on your GitHub.
                  </p>
                </div>

                <div className="card p-4 sm:col-span-2">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Typical architecture
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {[
                      "Next.js app router frontend",
                      "Flutter mobile app",
                      "Python FastAPI backend",
                      "PostgreSQL database",
                      "Vercel / cloud deploy",
                      "CI/CD and monitoring",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1 text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-14 sm:py-18">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-heading">Services</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                One team for web, mobile, and backend.
              </h2>
              <p className="section-subtitle">
                Sysral is built around three skill sets that fit together —
                frontend, mobile, and backend. You can hire us for the full
                stack or just one layer.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="badge">MVPs &amp; greenfield builds</span>
              <span className="badge">Refactors &amp; migrations</span>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <article className="card">
              <h3 className="mb-2 text-base font-semibold text-white">
                Web &amp; SaaS (Next.js)
              </h3>
              <p className="mb-4 text-sm text-slate-300/90">
                High‑performing web apps and sites built on Next.js and Vercel.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300/90">
                <li>• Product dashboards &amp; admin panels</li>
                <li>• Marketing sites that are fast &amp; SEO‑ready</li>
                <li>• Authentication, role‑based access, payments</li>
              </ul>
            </article>

            <article className="card">
              <h3 className="mb-2 text-base font-semibold text-white">
                Mobile apps (Flutter)
              </h3>
              <p className="mb-4 text-sm text-slate-300/90">
                Single codebase, native feel on iOS and Android.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300/90">
                <li>• User‑facing apps &amp; internal tools</li>
                <li>• Clean architecture &amp; state management</li>
                <li>• Deep integration with your backend &amp; APIs</li>
              </ul>
            </article>

            <article className="card">
              <h3 className="mb-2 text-base font-semibold text-white">
                APIs &amp; automation (Python)
              </h3>
              <p className="mb-4 text-sm text-slate-300/90">
                Robust backends, scripts, and integrations.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300/90">
                <li>• REST APIs with FastAPI or Django</li>
                <li>• Scheduled jobs, webhooks, automation</li>
                <li>• Integrations with third‑party services</li>
              </ul>
            </article>
          </div>
        </section>

        {/* STACK / HIGHLIGHTS */}
        <section id="stack" className="py-14 sm:py-18">
          <p className="section-heading">Tech stack</p>
          <div className="mt-2 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-start">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Modern tools, opinionated defaults.
              </h2>
              <p className="section-subtitle">
                We don’t try every tool. We go deep on a small stack that’s
                proven, well‑documented, and great for long‑term teams.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 text-[11px]">
                {[
                  "Next.js",
                  "React",
                  "Tailwind CSS",
                  "Vercel",
                  "Flutter",
                  "Dart",
                  "Python",
                  "FastAPI",
                  "Django",
                  "PostgreSQL",
                  "Supabase",
                  "REST APIs",
                  "GitHub",
                  "CI/CD",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1 text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="card space-y-4 text-xs">
              <div>
                <p className="text-[11px] font-semibold text-slate-200">
                  Why this stack?
                </p>
                <p className="mt-1 text-slate-300/90">
                  It&apos;s fast to iterate on, easy to hire for, and supported
                  by great documentation and communities.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-3">
                  <p className="text-[11px] text-slate-400">Deployment</p>
                  <p className="text-lg font-semibold text-slate-50">
                    One click
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    CI/CD to Vercel or your cloud.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-3">
                  <p className="text-[11px] text-slate-400">
                    Monitoring &amp; logs
                  </p>
                  <p className="text-lg font-semibold text-slate-50">
                    Built in
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Basic metrics, logs, and alerts included.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS / SHOWCASE */}
        <section id="projects" className="py-14 sm:py-18">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-heading">Example projects</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                The kind of work Sysral ships.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-300/90">
              Client names are anonymised here, but the patterns and architecture
              are real.
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <article className="card flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Analytics SaaS dashboard
                </h3>
                <p className="mt-2 text-sm text-slate-300/90">
                  Next.js dashboard with role‑based access, custom charts, and
                  Python backend for heavy data processing.
                </p>
              </div>
              <dl className="mt-4 space-y-1 text-[11px] text-slate-400">
                <div className="flex justify-between">
                  <dt>Stack</dt>
                  <dd>Next.js · Python · Postgres</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Result</dt>
                  <dd className="text-slate-200">
                    2× faster reporting workflows
                  </dd>
                </div>
              </dl>
            </article>

            <article className="card flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Field service mobile app
                </h3>
                <p className="mt-2 text-sm text-slate-300/90">
                  Flutter app for technicians with offline support and sync to a
                  Python API.
                </p>
              </div>
              <dl className="mt-4 space-y-1 text-[11px] text-slate-400">
                <div className="flex justify-between">
                  <dt>Stack</dt>
                  <dd>Flutter · FastAPI</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Result</dt>
                  <dd className="text-slate-200">
                    30% fewer missed visits
                  </dd>
                </div>
              </dl>
            </article>

            <article className="card flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  B2B marketing &amp; docs site
                </h3>
                <p className="mt-2 text-sm text-slate-300/90">
                  Fast marketing site + documentation hub built on Next.js and
                  deployed to Vercel.
                </p>
              </div>
              <dl className="mt-4 space-y-1 text-[11px] text-slate-400">
                <div className="flex justify-between">
                  <dt>Stack</dt>
                  <dd>Next.js · MDX</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Result</dt>
                  <dd className="text-slate-200">
                    3× more inbound product demos
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="border-y border-slate-900/80 py-14 sm:py-18">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-start">
            <div className="space-y-4">
              <p className="section-heading">Process</p>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Simple, structured, and transparent.
              </h2>
              <p className="section-subtitle">
                You always know what we&apos;re working on and why. No mystery
                sprints, no surprise scope changes.
              </p>
              <ul className="mt-2 space-y-2 text-sm text-slate-300/90">
                <li>• Weekly updates with a simple progress summary</li>
                <li>• Shared project board (Linear, Jira, or GitHub)</li>
                <li>• Direct chat with the three founders of Sysral</li>
              </ul>
            </div>

            <div className="space-y-4 text-xs">
              <div className="card">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  3 main phases
                </p>
                <ol className="space-y-3">
                  <li>
                    <p className="font-medium text-slate-100">
                      01 · Discovery &amp; scope
                    </p>
                    <p className="mt-1 text-slate-300/90">
                      Understand your users, constraints, and goals. Define a
                      realistic first version.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium text-slate-100">
                      02 · Design &amp; architecture
                    </p>
                    <p className="mt-1 text-slate-300/90">
                      UX flows, UI directions, tech plan for web, mobile, and
                      backend.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium text-slate-100">
                      03 · Build, launch &amp; iterate
                    </p>
                    <p className="mt-1 text-slate-300/90">
                      Implement, test, deploy, and refine based on real usage.
                    </p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="py-14 sm:py-18">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-heading">Team</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Three founders, one product mindset.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-300/90">
              Change the placeholders below to your real names and profiles.
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="card">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Founder · Web &amp; Product
              </p>
              <h3 className="mt-2 text-sm font-semibold text-white">
                [Your Name — Next.js &amp; Frontend]
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Next.js · React · UI/UX · Design systems
              </p>
              <p className="mt-3 text-sm text-slate-300/90">
                Leads web experiences, design systems, and product focus on
                every project.
              </p>
            </div>

            <div className="card">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Founder · Mobile
              </p>
              <h3 className="mt-2 text-sm font-semibold text-white">
                [Your Name — Flutter]
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Flutter · Dart · mobile architecture
              </p>
              <p className="mt-3 text-sm text-slate-300/90">
                Builds smooth, reliable Flutter apps that connect cleanly to
                your APIs.
              </p>
            </div>

            <div className="card">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Founder · Backend &amp; DevOps
              </p>
              <h3 className="mt-2 text-sm font-semibold text-white">
                [Your Name — Python &amp; Infra]
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Python · FastAPI · databases · cloud
              </p>
              <p className="mt-3 text-sm text-slate-300/90">
                Designs APIs, databases, and deployment pipelines that are easy
                to maintain.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-14 sm:py-18">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-start">
            <div>
              <p className="section-heading">Contact</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Tell us what you want to build.
              </h2>
              <p className="section-subtitle">
                Email is the best place to start. Share a short description of
                your idea, product, or challenge and we&apos;ll respond with
                next steps.
              </p>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex gap-3">
                  <dt className="w-24 text-slate-400">Email</dt>
                  <dd>
                    <a
                      href="mailto:hello@sysral.com"
                      className="font-medium text-sky-400 hover:text-sky-300"
                    >
                      hello@sysral.com
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-24 text-slate-400">Location</dt>
                  <dd>Remote — working with teams worldwide.</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-24 text-slate-400">Availability</dt>
                  <dd>Currently open for new projects.</dd>
                </div>
              </dl>
            </div>

            {/* Simple (non-functional) contact form UI */}
            <div className="card">
              <h3 className="mb-2 text-base font-semibold text-white">
                Quick project brief
              </h3>
              <p className="mb-4 text-xs text-slate-300/90">
                This form doesn&apos;t send anywhere yet, but it shows what
                details to include in your email.
              </p>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300/90">What to build</label>
                  <input
                    type="text"
                    placeholder="Web app, mobile app, backend, or all three"
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300/90">Timeline</label>
                  <input
                    type="text"
                    placeholder="For example: Launch in 3 months"
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300/90">Context &amp; links</label>
                  <textarea
                    rows={3}
                    placeholder="Share any existing product links, references, or constraints."
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-sky-500"
                  />
                </div>
              </div>
              <a
                href="mailto:hello@sysral.com?subject=Project%20inquiry%20for%20Sysral"
                className="btn-primary mt-4 w-full justify-center"
              >
                Email this to Sysral
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}