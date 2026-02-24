const hero = document.getElementById("hero");
const reveal = document.getElementById("fireReveal");
const audio = document.getElementById("ambient-sound");

let mouseX = 0;
let mouseY = 0;
let x = 0;
let y = 0;
let visible = false;
let audioStarted = false;

function animate() {
  x += (mouseX - x) * 0.05;
  y += (mouseY - y) * 0.05;

  reveal.style.setProperty("--x", `${x}px`);
  reveal.style.setProperty("--y", `${y}px`);

  requestAnimationFrame(animate);
}
animate();

function startAudio() {
  if (!audioStarted) {
    audio.play().catch(() => {});
    audioStarted = true;
  }
}

hero.addEventListener("mousemove", (e) => {
  const rect = hero.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;

  reveal.classList.add("active");
  visible = true;
  startAudio();
});

hero.addEventListener("mouseleave", () => {
  visible = false;
  reveal.classList.remove("active");
});

hero.addEventListener("touchmove", (e) => {
  const rect = hero.getBoundingClientRect();
  mouseX = e.touches[0].clientX - rect.left;
  mouseY = e.touches[0].clientY - rect.top;

  reveal.classList.add("active");
  startAudio();
});