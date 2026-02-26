// src/App.tsx
import { useEffect } from "react";
import { api } from "./lib/api";
import { Route, RouterProvider, Routes, useRouter } from "./lib/router";
import { useAuthStore } from "./lib/store";

// Pages
import { DashboardPage, ForecastPage, LoginPage, OleCalculatorPage, RegisterPage, SettingsPage } from "./pages";

// Layouts
import { AuthLayout, DashboardLayout } from "./layouts";

import "./index.css";

// Auth check component
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, setUser, setLoading } = useAuthStore();
  const { path, navigate } = useRouter();

  useEffect(() => {
    // Check if user is logged in on mount
    const checkAuth = async () => {
      try {
        const res = await api.api.auth.me.get();
        if (res.data?.success && res.data.user) {
          setUser(res.data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [setUser, setLoading]);

  useEffect(() => {
    if (isLoading) return;

    const publicPaths = ["/login", "/register"];
    const isPublicPath = publicPaths.includes(path);

    if (!isAuthenticated && !isPublicPath) {
      navigate("/login");
    } else if (isAuthenticated && isPublicPath) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, isLoading, path, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return <>{children}</>;
}

// App Router
function AppRouter() {
  const { path } = useRouter();
  const { isAuthenticated } = useAuthStore();

  // Auth pages (render directly to avoid undefined component in Route)
  if (path === "/login") {
    return (
      <AuthLayout>
        <LoginPage />
      </AuthLayout>
    );
  }
  if (path === "/register") {
    return (
      <AuthLayout>
        <RegisterPage />
      </AuthLayout>
    );
  }

  // Dashboard pages (protected)
  if (isAuthenticated) {
    return (
      <DashboardLayout>
        <Routes>
          <Route path="/" component={DashboardPage} />
          <Route path="/dashboard" component={DashboardPage} />
          <Route path="/forecast" component={ForecastPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route path="/calculator" component={OleCalculatorPage} />
        </Routes>
      </DashboardLayout>
    );
  }

  return null;
}

export function App() {
  return (
    <RouterProvider>
      <AuthGuard>
        <AppRouter />
      </AuthGuard>
    </RouterProvider>
  );
}

export default App;
