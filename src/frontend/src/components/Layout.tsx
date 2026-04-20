import { Link, useLocation } from "@tanstack/react-router";
import { AreaChart, BarChart3, Film, Swords, TrendingUp } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { to: "/", label: "Dashboard", icon: BarChart3 },
  { to: "/compare", label: "Compare", icon: TrendingUp },
  { to: "/clash", label: "Clash", icon: Swords },
  { to: "/charts", label: "Analytics", icon: AreaChart },
] as const;

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-cinematic">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              data-ocid="header.link"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center transition-smooth group-hover:bg-primary/30">
                <Film className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-base text-foreground tracking-tight">
                  CineAnalytics
                </span>
                <span className="text-[10px] font-medium text-primary/80 uppercase tracking-widest">
                  AI
                </span>
              </div>
            </Link>

            {/* Nav */}
            <nav
              className="flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map(({ to, label, icon: Icon }) => {
                const isActive =
                  to === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                      isActive
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                    }`}
                    data-ocid={`nav.${label.toLowerCase()}.link`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Live indicator */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[oklch(var(--chart-1))] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[oklch(var(--chart-1))]" />
              </span>
              <span className="hidden sm:inline">Live</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <main className="flex-1 bg-background">{children}</main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary/60" />
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">
                  CineAnalytics AI
                </span>{" "}
                — Real-time box office intelligence
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary/70 hover:text-primary transition-colors duration-200"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
