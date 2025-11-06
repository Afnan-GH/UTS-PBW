// === Smooth Scroll ===
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    if (link.hash !== "") {
      e.preventDefault();
      const target = document.querySelector(link.hash);
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// === Tombol Scroll ke Atas ===
const scrollBtn = document.createElement("button");
scrollBtn.textContent = "↑";
scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "30px";
scrollBtn.style.right = "30px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.fontSize = "20px";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.background = "#d35400";
scrollBtn.style.color = "white";
scrollBtn.style.border = "none";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "10";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// === Dark Mode Toggle ===
const darkBtn = document.createElement("button");
darkBtn.textContent = "🌙";
darkBtn.style.position = "fixed";
darkBtn.style.bottom = "90px";
darkBtn.style.right = "30px";
darkBtn.style.padding = "10px";
darkBtn.style.borderRadius = "50%";
darkBtn.style.border = "none";
darkBtn.style.background = "#f39c12";
darkBtn.style.color = "white";
darkBtn.style.fontSize = "18px";
darkBtn.style.cursor = "pointer";
darkBtn.style.zIndex = "10";
document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
