export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-slate-400/80">
        <span>© {new Date().getFullYear()} Sysral All rights reserved.</span>
      </div>
    </footer>
  );
}