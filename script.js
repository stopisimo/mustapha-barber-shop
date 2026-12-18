// ===================================
// MUSTAPHA BARBER SHOP - STATIC CONFIG
// No backend required
// ===================================

const BARBER_CONFIG = {
    business: {
        name: "MUSTAPHA BARBER SHOP",
        whatsapp_number: "34602552055",
        currency: "€",
        instagram_url: "https://www.instagram.com/mustapha_barber_shop9/"
    },
    services: [
        {
            name: "Corte",
            description: "Corte de pelo.",
            price: 7,
            duration: 40,
            featured: false
        },
        {
            name: "Barba",
            description: "Arreglo y perfilado de barba.",
            price: 5,
            duration: 20,
            featured: false
        },
        {
            name: "Corte + Barba",
            description: "Servicio completo de corte y barba.",
            price: 12,
            duration: 60,
            featured: true
        }
    ]
};

function renderBusinessNameFromConfig() {
    const businessName = BARBER_CONFIG.business.name;

    const pageTitle = document.getElementById("pageTitle");
    const headerName = document.getElementById("headerBusinessName");
    const footerName = document.getElementById("footerBusinessName");

    if (pageTitle) pageTitle.textContent = `${businessName} | Barbería Premium`;
    if (headerName) headerName.textContent = businessName;
    if (footerName) footerName.textContent = businessName;
}

function renderWhatsAppButtonFromConfig() {
    const button = document.getElementById("whatsappButton");
    if (!button) return;

    const phoneNumber = BARBER_CONFIG.business.whatsapp_number.replace(/\D/g, "");
    const message = `Hola, me gustaría consultar sobre vuestros servicios en ${BARBER_CONFIG.business.name}.`;

    button.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    button.hidden = false;
}

function renderInstagramButtonFromConfig() {
    const button = document.getElementById("instagramButton");
    if (!button) return;

    button.href = BARBER_CONFIG.business.instagram_url;
    button.hidden = false;
}

function renderServicesFromConfig() {
    const serviceGrid = document.querySelector(".service-grid");
    if (!serviceGrid) return;

    serviceGrid.replaceChildren();

    BARBER_CONFIG.services.forEach((service, index) => {
        const card = document.createElement("article");
        card.className = service.featured ? "service-card featured" : "service-card";

        const number = document.createElement("div");
        number.className = "service-number";
        number.textContent = String(index + 1).padStart(2, "0");
        card.appendChild(number);

        if (service.featured) {
            const popular = document.createElement("span");
            popular.className = "popular";
            popular.textContent = "MÁS SOLICITADO";
            card.appendChild(popular);
        }

        const heading = document.createElement("h3");
        heading.textContent = service.name;

        const description = document.createElement("p");
        description.textContent = service.description;

        const bottom = document.createElement("div");
        bottom.className = "service-bottom";

        const duration = document.createElement("span");
        duration.textContent = `${service.duration} min`;

        const price = document.createElement("strong");
        price.textContent = `${service.price} ${BARBER_CONFIG.business.currency}`;

        bottom.append(duration, price);
        card.append(heading, description, bottom);
        serviceGrid.appendChild(card);
    });
}

function startBarberWebsite() {

// ===================================
// BARBER SIMO - INTERACTIONS
// ===================================

// MUSTAPHA — Premium mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    const closeMenu = () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            navigation.classList.contains("active") &&
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navigation.classList.contains("active")) {
            closeMenu();
            menuToggle.focus();
        }
    });
}

// Current year
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

} // End startBarberWebsite()

renderBusinessNameFromConfig();
renderWhatsAppButtonFromConfig();
renderInstagramButtonFromConfig();
renderServicesFromConfig();
startBarberWebsite();

/* MUSTAPHA — reliable premium reveal */
(() => {
  const selectors = [
    ".stats > div",
    ".section-heading",
    ".service-card",
    ".gallery-item",
    ".local-photo",
    ".local-info",
    ".luxury-about .about-content"
  ];

  const start = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -25px 0px"
    });

    const prepare = (root) => {
      if (root.nodeType !== 1) return;

      const elements = [];
      if (root.matches(selectors.join(","))) elements.push(root);
      elements.push(...root.querySelectorAll(selectors.join(",")));

      elements.forEach((el) => {
        if (el.dataset.motionReady) return;

        el.dataset.motionReady = "true";
        el.classList.add("motion-reveal");
        observer.observe(el);
      });
    };

    prepare(document.body);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(prepare);
      });
    });

    mutations.observe(document.body, {
      childList: true,
      subtree: true
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
