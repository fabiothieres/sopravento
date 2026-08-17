const WHATSAPP = "554891499033";

const products = [
  {
    name: "Vela aromática",
    description: "Casa em calma",
    image: "assets/vela-ritual.jpg",
    alt: "Velas Sopra Vento e vela acesa em ritual aromático",
    className: "tile-1",
    message: "Olá, vim pelo site da Sopra Vento e tenho interesse na Vela Aromática."
  },
  {
    name: "Vela de massagem",
    description: "Toque e presença",
    image: "assets/vela-massagem.webp",
    alt: "Vela de massagem Sopra Vento em cenário quente e acolhedor",
    className: "tile-2",
    message: "Olá, vim pelo site da Sopra Vento e tenho interesse na Vela de Massagem."
  },
  {
    name: "Espuma facial",
    description: "Limpeza gentil",
    image: "assets/espuma-facial.webp",
    alt: "Espuma Facial Sopra Vento com extratos naturais",
    className: "tile-3",
    message: "Olá, vim pelo site da Sopra Vento e tenho interesse na Espuma Facial."
  },
  {
    name: "Creme para mãos",
    description: "Cuidado diário",
    image: "assets/creme-maos.webp",
    alt: "Creme para mãos Sopra Vento",
    className: "tile-4",
    message: "Olá, vim pelo site da Sopra Vento e tenho interesse no Creme para Mãos."
  },
  {
    name: "Condicionador sólido",
    description: "Ritual de banho",
    image: "assets/condicionador-solido.webp",
    alt: "Condicionador sólido Sopra Vento com bolsa de tecido",
    className: "tile-5",
    message: "Olá, vim pelo site da Sopra Vento e tenho interesse no Condicionador Sólido."
  },
  {
    name: "Banho de açaí",
    description: "Pele macia",
    image: "assets/banho-acai.webp",
    alt: "Banho de açaí Sopra Vento",
    className: "tile-6",
    message: "Olá, vim pelo site da Sopra Vento e tenho interesse no Banho de Açaí."
  }
];

const whatsappLink = (message) => `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(message)}`;

function renderProducts() {
  const grid = document.querySelector("#product-grid");
  grid.innerHTML = products.map((product) => `
    <article class="product-tile ${product.className}" data-product-card>
      <img src="${product.image}" alt="${product.alt}" loading="lazy" />
      <div class="product-tile-content">
        <div><small>${product.description}</small><h3>${product.name}</h3></div>
        <a class="discover" href="${whatsappLink(product.message)}" target="_blank" rel="noreferrer" aria-label="Perguntar sobre ${product.name} no WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg></a>
      </div>
    </article>
  `).join("");
}

function initializeWhatsAppLinks() {
  document.querySelectorAll(".js-whatsapp").forEach((link) => {
    link.href = whatsappLink(link.dataset.message || "Olá, vim pelo site da Sopra Vento.");
  });
}

function initializeMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.gsap || !window.ScrollTrigger) return;

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-copy > *", { y: 25, autoAlpha: 0, duration: 1.05, stagger: 0.12, ease: "power3.out", delay: 0.15 });
  gsap.from("[data-hero-media]", { y: 40, scale: 0.96, autoAlpha: 0, duration: 1.35, ease: "power3.out", delay: 0.1 });

  gsap.utils.toArray("[data-reveal]").forEach((element) => {
    if (element.closest(".hero")) return;
    gsap.from(element, {
      y: 34,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 86%", once: true }
    });
  });

  gsap.from("[data-product-card]", {
    y: 38,
    autoAlpha: 0,
    duration: .88,
    stagger: .08,
    ease: "power3.out",
    scrollTrigger: { trigger: ".product-grid", start: "top 83%", once: true }
  });

  gsap.utils.toArray("[data-media]").forEach((media) => {
    gsap.fromTo(media, { scale: .89, autoAlpha: .28 }, {
      scale: 1,
      autoAlpha: 1,
      ease: "none",
      scrollTrigger: { trigger: media, start: "top bottom", end: "bottom 48%", scrub: 1.1 }
    });
  });

  document.querySelectorAll("[data-product-card], .insta-photo, .scene-image").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      gsap.to(card, { rotateY: x * 1.2, rotateX: y * -1.2, transformPerspective: 800, duration: .45, ease: "power2.out" });
    });
    card.addEventListener("pointerleave", () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: .7, ease: "power3.out" }));
  });

  window.addEventListener("scroll", () => document.querySelector(".site-header").classList.toggle("is-scrolled", window.scrollY > 24), { passive: true });
}

renderProducts();
initializeWhatsAppLinks();
initializeMotion();
