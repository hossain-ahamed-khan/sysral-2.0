export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-slate-400/80 lg:flex-row lg:items-center lg:justify-between lg:px-0">
        <span>© {new Date().getFullYear()} Sysral Studio. All rights reserved.</span>
        <div className="flex flex-wrap items-center gap-3">
          <span>Built with Next.js, Tailwind CSS &amp; deployed on Vercel.</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:inline-block" />
          <span className="hidden sm:inline-block text-slate-500">
            Web · Mobile · Backend
          </span>
        </div>
      </div>
    </footer>
  );
}