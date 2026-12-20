import { useEffect } from "react";

export function useBodyScrollLock() {
  useEffect(() => {
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.overflow = "hidden";
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.width = "100%";
    return () => {
      style.overflow = "";
      style.position = "";
      style.top = "";
      style.width = "";
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, []);
}

export default useBodyScrollLock;
