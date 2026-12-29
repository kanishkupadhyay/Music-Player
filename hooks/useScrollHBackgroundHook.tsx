import { useEffect, useState } from "react";

/**
 * Hook for toggling boolean based on page scroll
 * @param threshold number of pixels to trigger the change
 */
export const useScrollBackground = (threshold: number = 10) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    // scrollable parent
    const scrollParent =
      document.scrollingElement || document.getElementById("__next") || document.body;

    const handleScroll = () => {
      setActive(scrollParent.scrollTop > threshold);
    };

    scrollParent.addEventListener("scroll", handleScroll);

    return () => scrollParent.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return active;
};
