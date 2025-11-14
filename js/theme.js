(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("sitta-theme");

  // Terapkan tema sesuai penyimpanan
  if (saved === "dark") root.classList.add("dark");

  // Jika tombol ada (hanya di index.html)
  if (btn) {
    function update() {
      if (root.classList.contains("dark")) {
        btn.textContent = "☀️";
        localStorage.setItem("sitta-theme", "dark");
      } else {
        btn.textContent = "🌙";
        localStorage.setItem("sitta-theme", "light");
      }
    }

    btn.addEventListener("click", () => {
      root.classList.toggle("dark");
      update();
    });

    update();
  }
})();
