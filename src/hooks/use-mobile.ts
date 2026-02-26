import { useEffect, useState } from "react";
import { useUIStore } from "../lib/stores/ui";

/**
 * Hook to detect mobile viewport and sync with UI store
 */
export function useMobile(breakpoint = 1024) {
  const [isMobile, setIsMobile] = useState(false);
  const setStoreMobile = useUIStore((state) => state.setIsMobile);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < breakpoint;
      setIsMobile(mobile);
      setStoreMobile(mobile);
    };

    // Check on mount
    checkMobile();

    // Listen for resize
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint, setStoreMobile]);

  return isMobile;
}

export default useMobile;
