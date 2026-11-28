// CONTADOR (mes en JS es 0-indexed: 0 = enero, 2 = marzo, 10 = noviembre)
const fechaEvento = new Date(2027, 2, 13, 21, 0, 0);
const countdown = document.getElementById("countdown");

function actualizarContador() {
  if (!countdown) return;

  const ahora = new Date();
  const diff = fechaEvento - ahora;

  if (diff <= 0) {
    countdown.textContent = "¡Ya empezó!";
    return;
  }

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  countdown.textContent = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}

actualizarContador();
setInterval(actualizarContador, 1000);

// MODAL
let scrollPosition = 0;

function abrirModal() {
  const modal = document.getElementById("modal");
  if (!modal || modal.classList.contains("activo")) return;

  scrollPosition = window.scrollY;
  modal.classList.add("activo");

  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = "100%";
}

function cerrarModal(e) {
  const modal = document.getElementById("modal");
  if (!modal || !modal.classList.contains("activo")) return;
  if (e && e.target !== modal) return;

  modal.classList.remove("activo");

  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";

  window.scrollTo(0, scrollPosition);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarModal();
  }
});

// PARALLAX REAL
const heroImg = document.querySelector(".hero-img");
let ticking = false;

window.addEventListener("scroll", () => {
  if (!heroImg || ticking) return;

  ticking = true;
  requestAnimationFrame(() => {
    const scroll = window.scrollY;
    heroImg.style.transform = `translateY(${scroll * 0.3}px)`;
    ticking = false;
  });
});

// ANIMACION SOLO TEXTO
const textos = document.querySelectorAll(".titulo, .texto, .nombre");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

textos.forEach((el) => observer.observe(el));