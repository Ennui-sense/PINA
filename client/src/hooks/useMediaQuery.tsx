import { useEffect, useState } from "react";

import type { Breakpoint } from "./breakpoints";
import { BREAKPOINTS_REM } from "./breakpoints";

export const useMediaQuery = (breakpoint: Breakpoint) => {
  const [matches, setMatches] = useState<boolean>(
    window.matchMedia(`(max-width: ${BREAKPOINTS_REM[breakpoint]}rem)`).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(max-width: ${BREAKPOINTS_REM[breakpoint]}rem)`,
    );

    const handleChange = () => {
      setMatches(mediaQuery.matches);
    };

    handleChange();

    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [breakpoint]);

  return matches;
};
