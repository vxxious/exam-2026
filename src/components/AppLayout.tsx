import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { CheckSquare, LogOut, User, LogIn } from "lucide-react";
import { toast } from "sonner";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container flex h-14 items-center justify-between" aria-label="Main navigation">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary"
          >
            <CheckSquare className="h-5 w-5" aria-hidden="true" />
            <span>TaskFlow</span>
          </Link>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/profile" aria-label="View profile">
                    <User className="mr-1 h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{user?.name || "Profile"}</span>
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={handleLogout} aria-label="Log out">
                  <LogOut className="mr-1 h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            ) : (
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">
                  <LogIn className="mr-1 h-4 w-4" aria-hidden="true" />
                  <span>Login</span>
                </Link>
              </Button>
            )}
          </div>
        </nav>
      </header>

      <main className="container flex-1 py-6">{children}</main>

      <footer className="border-t py-4">
        <div className="container text-center text-sm text-muted-foreground">
          TaskFlow &mdash; Todo Application
        </div>
      </footer>
    </div>
  );
}
