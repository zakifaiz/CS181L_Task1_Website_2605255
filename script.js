// 1. Dark / Light Theme Switcher
const themeToggleBtn = document.getElementById("theme-toggle");

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// 2. Show / Hide Exam-Week Tips Control
const toggleTipsBtn = document.getElementById("toggle-tips");
const examTipsBox = document.getElementById("exam-tips");

toggleTipsBtn.addEventListener("click", () => {
  const isHidden = examTipsBox.classList.toggle("hidden");
  toggleTipsBtn.textContent = isHidden ? "Show Exam-Week Tips" : "Hide Exam-Week Tips";
  toggleTipsBtn.setAttribute("aria-expanded", String(!isHidden));
});