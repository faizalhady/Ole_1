// src/lib/router.tsx
import { useState, useEffect, createContext, useContext, type ReactNode } from "react";

interface RouterContextType {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextType | null>(null);

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within RouterProvider");
  return ctx;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (to: string) => {
    window.history.pushState({}, "", to);
    setPath(to);
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

// Simple Link component
export function Link({ 
  to, 
  children, 
  className 
}: { 
  to: string; 
  children: ReactNode; 
  className?: string;
}) {
  const { navigate } = useRouter();
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

// Route component
export function Route({ 
  path, 
  component: Component 
}: { 
  path: string; 
  component: React.ComponentType;
}) {
  const { path: currentPath } = useRouter();
  
  if (currentPath !== path) return null;
  if (!Component) {
    console.error(`Route "${path}" received invalid component:`, Component);
    return <div className="p-4 text-destructive">Page failed to load. Check console.</div>;
  }
  return <Component />;
}

// Simple route matching
export function Routes({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
