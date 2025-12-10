// theme.js

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
  
    // Load saved theme
    const savedTheme = localStorage.getItem("threefolds-theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark-mode");
    }
  
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
  
      // Save preference
      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("threefolds-theme", "dark");
      } else {
        localStorage.setItem("threefolds-theme", "light");
      }
    });
  });  