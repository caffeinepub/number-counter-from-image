import { Button } from "@/components/ui/button";
import { Cpu, LogIn, LogOut } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface NavbarProps {
  onGetStarted: () => void;
  onHistoryClick: () => void;
  onHowItWorksClick: () => void;
}

export function Navbar({
  onGetStarted,
  onHistoryClick,
  onHowItWorksClick,
}: NavbarProps) {
  const { identity, login, clear, isLoggingIn, loginStatus } =
    useInternetIdentity();
  const isLoggedIn = !!identity;

  return (
    <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur-sm border-b border-border shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-orange">
            <Cpu className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            PieceCount
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-6">
          <button
            type="button"
            data-ocid="nav.how_it_works.link"
            onClick={onHowItWorksClick}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            How It Works
          </button>
          <button
            type="button"
            data-ocid="nav.history.link"
            onClick={onHistoryClick}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            History
          </button>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <Button
              data-ocid="nav.logout.button"
              variant="ghost"
              size="sm"
              onClick={clear}
              className="text-muted-foreground hover:text-foreground gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          ) : (
            <Button
              data-ocid="nav.login.button"
              variant="ghost"
              size="sm"
              onClick={login}
              disabled={isLoggingIn || loginStatus === "initializing"}
              className="text-muted-foreground hover:text-foreground gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Sign In</span>
            </Button>
          )}
          <Button
            data-ocid="nav.get_started.button"
            onClick={onGetStarted}
            className="rounded-full bg-primary text-primary-foreground hover:opacity-90 shadow-orange px-5 font-semibold"
            size="sm"
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
