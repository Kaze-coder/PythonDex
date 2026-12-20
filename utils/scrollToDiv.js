export default function scrollToDiv({ divId, offSet = 50 }) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const el = document.getElementById(divId);
  if (el) {
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top - offSet;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
