// src/layouts/DashboardLayout.tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Calculator,
  ChartNoAxesCombined,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { api } from "../lib/api";
import { useRouter } from "../lib/router";
import { useAuthStore, useUIStore } from "../lib/store";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/forecast", icon: ChartNoAxesCombined, label: "Forecast" },
  { to: "/calculator", icon: Calculator, label: "Calculator" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export function DashboardLayout({ children }: { children: ReactNode }) {
  const { path, navigate } = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const sidebarCollapsed = useUIStore((s) => s.sidebarCollapsed);
  const setSidebarCollapsed = useUIStore((s) => s.setSidebarCollapsed);
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const setSidebarOpen = useUIStore((s) => s.setSidebarOpen);

  const handleLogout = async () => {
    await api.api.auth.logout.post();
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile header */}
      <header className="lg:hidden sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <span className="font-semibold">OLE Analyzer</span>
          <div className="w-9" />
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex flex-col border-r bg-card transition-all duration-300",
            sidebarCollapsed ? "w-16" : "w-64",
            "lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Logo area - clickable to toggle sidebar */}
          <div
            className="flex h-14 items-center border-b px-4 cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {!sidebarCollapsed && (
              <span className="font-bold text-xl">OLE Analyzer</span>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 space-y-1 p-2">
            {navItems.map((item) => (
              <Button
                key={item.to}
                variant={path === item.to ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  sidebarCollapsed && "justify-center px-2"
                )}
                onClick={() => {
                  navigate(item.to);
                  setSidebarOpen(false);
                }}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </Button>
            ))}
          </nav>

          {/* User */}
          <div className="border-t p-2">
            {!sidebarCollapsed && user && (
              <div className="mb-2 px-3 py-2">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            )}
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 text-destructive hover:text-destructive",
                sidebarCollapsed && "justify-center px-2"
              )}
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5 shrink-0" />
              {!sidebarCollapsed && <span>Sign out</span>}
            </Button>
          </div>

          {/* Collapse toggle removed */}
        </aside>

        {/* Overlay (mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main
          className={cn(
            "flex-1 transition-all duration-300",
            sidebarCollapsed ? "lg:ml-16" : "lg:ml-64"
          )}
        >
          <div className="container py-6 px-4 lg:px-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
