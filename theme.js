(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("toggledark");
  if (!toggle) return;

  let savedTheme = "";
  try {
    savedTheme = localStorage.getItem("gadget-theme") || "";
  } catch {
    // Storage can be unavailable for local files; the toggle still works for this page.
  }

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.classList.add("theme-mode");
    root.classList.toggle("theme-dark", isDark);
    root.classList.toggle("theme-light", !isDark);
    root.dataset.bsTheme = isDark ? "dark" : "light";
    const icon = toggle.querySelector("i");
    if (icon) {
      icon.className = isDark ? "bi bi-moon-stars-fill" : "bi bi-brightness-high-fill";
    }
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    toggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
    try {
      localStorage.setItem("gadget-theme", isDark ? "dark" : "light");
    } catch {
      // Keep the current page usable even when browser storage is unavailable.
    }
  };

  applyTheme(savedTheme === "dark" ? "dark" : "light");
  toggle.addEventListener("click", () => {
    applyTheme(root.classList.contains("theme-dark") ? "light" : "dark");
  });
})();
