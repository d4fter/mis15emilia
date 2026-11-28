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

// COPIAR DATOS BANCARIOS
function copiarDato(texto, boton) {
  navigator.clipboard.writeText(texto).then(() => {
    const original = boton.textContent;
    boton.textContent = "¡Copiado!";
    setTimeout(() => {
      boton.textContent = original;
    }, 1800);
  });
}

// DESPLAZAMIENTO DEL HERO + SECCIONES DE FOTO AL HACER SCROLL
const heroImg = document.querySelector(".hero-img");
const seccionesFoto = document.querySelectorAll(".seccion-foto");
let ticking = false;

function actualizarScroll() {
  const scrollY = window.scrollY;
  const viewportH = window.innerHeight;

  if (heroImg) {
    heroImg.style.transform = `translateY(${scrollY * 0.25}px)`;
  }

  seccionesFoto.forEach((seccion) => {
    const img = seccion.querySelector(".foto-seccion-img");
    if (!img) return;

    const rect = seccion.getBoundingClientRect();
    const progreso = Math.min(1, Math.max(0, (viewportH - rect.top) / (viewportH + rect.height)));
    const offsetPorcentaje = -28 + progreso * 32;
    img.style.transform = `translateY(${offsetPorcentaje}%)`;
  });

  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(actualizarScroll);
  }
}, { passive: true });

actualizarScroll();
