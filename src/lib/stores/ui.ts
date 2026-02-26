import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type Theme = "light" | "dark" | "system";

interface UIState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // Theme
  theme: Theme;
  resolvedTheme: "light" | "dark";
  
  // Mobile
  isMobile: boolean;
  mobileMenuOpen: boolean;
  
  // Modals/Dialogs
  commandPaletteOpen: boolean;
  
  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setTheme: (theme: Theme) => void;
  setIsMobile: (isMobile: boolean) => void;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
}

// Helper to get system theme
const getSystemTheme = (): "light" | "dark" => {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// Helper to resolve theme
const resolveTheme = (theme: Theme): "light" | "dark" => {
  if (theme === "system") return getSystemTheme();
  return theme;
};

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // Initial state
      sidebarOpen: true,
      sidebarCollapsed: false,
      theme: "system",
      resolvedTheme: resolveTheme("system"),
      isMobile: false,
      mobileMenuOpen: false,
      commandPaletteOpen: false,

      // Sidebar actions
      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),

      // Theme actions
      setTheme: (theme) => {
        const resolvedTheme = resolveTheme(theme);
        // Apply to document
        if (typeof document !== "undefined") {
          document.documentElement.classList.remove("light", "dark");
          document.documentElement.classList.add(resolvedTheme);
        }
        set({ theme, resolvedTheme });
      },

      // Mobile actions
      setIsMobile: (isMobile) => set({ isMobile }),
      
      toggleMobileMenu: () =>
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
      
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),

      // Command palette
      toggleCommandPalette: () =>
        set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
      
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
    }),
    {
      name: "ui-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    }
  )
);

// Initialize theme on load
if (typeof window !== "undefined") {
  const stored = localStorage.getItem("ui-storage");
  if (stored) {
    try {
      const { state } = JSON.parse(stored);
      if (state?.theme) {
        const resolved = resolveTheme(state.theme);
        document.documentElement.classList.add(resolved);
      }
    } catch {
      // Ignore parse errors
    }
  }
}

// Selectors
export const selectSidebarOpen = (state: UIState) => state.sidebarOpen;
export const selectTheme = (state: UIState) => state.theme;
export const selectIsMobile = (state: UIState) => state.isMobile;
