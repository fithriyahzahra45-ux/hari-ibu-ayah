const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("show");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navigation.classList.remove("show"));
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const modal = document.getElementById("letterModal");
const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const closeBackdrop = document.getElementById("closeBackdrop");

function showLetter() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function hideLetter() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
openLetter.addEventListener("click", showLetter);
closeLetter.addEventListener("click", hideLetter);
closeBackdrop.addEventListener("click", hideLetter);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") hideLetter();
});

// Kelopak bunga kecil yang jatuh perlahan.
const petalLayer = document.getElementById("petalLayer");
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "♡";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (10 + Math.random() * 10) + "px";
  petal.style.animationDuration = (8 + Math.random() * 7) + "s";
  petalLayer.appendChild(petal);
  setTimeout(() => petal.remove(), 16000);
}
setInterval(createPetal, 1100);
