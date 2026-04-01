import { ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-card/15 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-4 md:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <span className="flex flex-col">
              <span className="text-lg font-bold text-foreground">Perceiv</span>
              <span className="text-xs text-muted-foreground">Misinformation Detector</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
              Docs
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
              About
            </a>
            <button className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/15">
              GitHub
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
