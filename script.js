const space = document.getElementById("space");
const hero = document.getElementById("hero-name");

/* HERO CENTER */
function getHeroCenter() {
  const r = hero.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/* FLOATING WORDS */
const words = ["Typography", "Web", "Print", "AI", "Process"];

words.forEach(text => {
  const el = document.createElement("div");
  el.className = "word";
  el.innerText = text;
  space.appendChild(el);

  el.angle = Math.random() * Math.PI * 2;
  el.speed = 0.0008 + Math.random() * 0.001;

  const padding = 100;
  el.radiusX = Math.min(hero.offsetWidth * 1.2, window.innerWidth / 2 - padding);
  el.radiusY = Math.min(hero.offsetHeight * 1.5, window.innerHeight / 2 - padding);

  el.addEventListener("click", () => {
    document.querySelectorAll(".word").forEach(w => w.classList.remove("active"));
    el.classList.add("active");

    const target = document.getElementById(text.toLowerCase());
    if (target) target.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => el.classList.remove("active"), 1200);
  });

  function animate() {
    const c = getHeroCenter();
    el.angle += el.speed;
    const x = c.x + Math.cos(el.angle) * el.radiusX;
    const y = c.y + Math.sin(el.angle) * el.radiusY;
    el.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});

/* HERO CLICK */
hero.addEventListener("click", () => {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

/* NAVBAR */
const buttons = document.querySelectorAll(".navbar button");
const sections = document.querySelectorAll("section");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.target).scrollIntoView({ behavior: "smooth" });
  });
});

window.addEventListener("scroll", () => {
  let current = "landing";
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 200) current = sec.id;
  });

  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === current);
  });
});
