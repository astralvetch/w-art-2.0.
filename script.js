// MENU MOBILE
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const aberto = navigation.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute(
    "aria-label",
    aberto ? "Fechar menu" : "Abrir menu"
  );
});

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// ANO AUTOMÁTICO
document.querySelector("#current-year").textContent =
  new Date().getFullYear();

// ANIMAÇÕES AO ROLAR
const elementos = document.querySelectorAll(
  ".section-heading, .about-text, .service-card, " +
  ".differential-item, .portfolio-item, " +
  ".quote-content, .contact-info, .map-container"
);

elementos.forEach(elemento => {
  elemento.classList.add("reveal");
});

const observador = new IntersectionObserver((entradas, observer) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observer.unobserve(entrada.target);
    }
  });
}, {
  threshold: 0.12
});

elementos.forEach(elemento => observador.observe(elemento));

// GALERIA DE PORTFÓLIO
const portfolioGrid = document.querySelector("#portfolio-grid");

const fotos = [
  "IMG_6910be90-35fc-487f-a4ce-8a5c0ec5bf9c.jpg",
  "IMG_c8a37f39-8338-48f2-aa2d-d1bd2d0ace45.webp",
  "IMG_c923fb9e-3182-4767-bf1c-bc088199e404.jpg",
  "Screenshot_20261215_173015_Instagram.jpg",
  "Screenshot_20261215_173032_Instagram.jpg",
  "Screenshot_20261215_173051_Instagram.jpg",
  "Screenshot_20261215_174641_Instagram.jpg",
  "Screenshot_20261215_174936_Instagram.jpg",
  "Screenshot_20261215_175221_Instagram.jpg",
  "Screenshot_20261215_175230_Instagram.jpg",
  "Screenshot_20261215_175418_Instagram.jpg"
];

if (fotos.length > 0) {
  portfolioGrid.innerHTML = "";

  fotos.forEach((foto, index) => {
    const item = document.createElement("div");
    item.className = "portfolio-item reveal";

    const imagem = document.createElement("img");
    imagem.src = "imagens/" + foto;
    imagem.alt = "Trabalho de comunicação visual da W Art " + (index + 1);
    imagem.loading = "lazy";

    item.appendChild(imagem);
    portfolioGrid.appendChild(item);
    observador.observe(item);
  });
}

