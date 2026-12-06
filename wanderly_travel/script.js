/* ==========================================================
   Wanderly Travel — Vanilla JavaScript
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const destinations = [
    {
      name: "Santorini", country: "Greece", category: "beach", price: 890,
      description: "Whitewashed villages, blue-domed churches and sunsets over the Aegean Sea.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1100&q=85",
      duration: "7 days", bestFor: "Island escapes"
    },
    {
      name: "Bali", country: "Indonesia", category: "culture", price: 1190,
      description: "Lush rice terraces, peaceful temples and warm tropical beaches.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1100&q=85",
      duration: "10 days", bestFor: "Nature & culture"
    },
    {
      name: "Paris", country: "France", category: "city", price: 740,
      description: "Art-filled afternoons, charming cafés and timeless city streets.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1100&q=85",
      duration: "5 days", bestFor: "Romantic city breaks"
    },
    {
      name: "Maldives", country: "Indian Ocean", category: "beach", price: 1690,
      description: "Turquoise lagoons, quiet islands and overwater villa living.",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1100&q=85",
      duration: "8 days", bestFor: "Luxury relaxation"
    },
    {
      name: "Rome", country: "Italy", category: "culture", price: 680,
      description: "Ancient landmarks, beautiful piazzas and unforgettable Italian food.",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1100&q=85",
      duration: "5 days", bestFor: "History & food"
    },
    {
      name: "Dubai", country: "UAE", category: "city", price: 990,
      description: "A striking mix of modern architecture, desert experiences and beaches.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1100&q=85",
      duration: "6 days", bestFor: "Modern adventures"
    }
  ];

  const tours = [
    {
      title: "Aegean Dream Escape", destination: "Santorini, Greece",
      duration: "7 days", people: "2–4 people", rating: "4.9 (128 reviews)",
      price: 1290, oldPrice: 1590, discount: "Save 19%",
      image: destinations[0].image, description: "A week of island views, boutique stays, a sunset cruise and time to explore Santorini at your own pace."
    },
    {
      title: "Bali Beyond the Ordinary", destination: "Bali, Indonesia",
      duration: "10 days", people: "2–6 people", rating: "5.0 (96 reviews)",
      price: 1740, oldPrice: null, discount: "",
      image: destinations[1].image, description: "Discover Ubud, emerald rice terraces, local cuisine and a few restorative days by the sea."
    },
    {
      title: "The Art of Paris", destination: "Paris, France",
      duration: "5 days", people: "2 people", rating: "4.8 (214 reviews)",
      price: 980, oldPrice: 1190, discount: "Save 18%",
      image: destinations[2].image, description: "A thoughtfully planned city break with a central hotel, guided highlights and plenty of free time."
    }
  ];

  const testimonials = [
    {
      name: "Olivia Bennett", detail: "Santorini, Greece",
      quote: "Every detail felt effortless. The hotel was beautiful, the local recommendations were wonderful and we came home with memories we'll treasure.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80"
    },
    {
      name: "Daniel & Sophie", detail: "Bali, Indonesia",
      quote: "Wanderly understood exactly the kind of trip we wanted. It was the perfect balance of exploring, relaxing and discovering somewhere new.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80"
    },
    {
      name: "Amelia Carter", detail: "Paris, France",
      quote: "The planning was personal from the first conversation. We found little cafés and quiet corners of Paris we would never have discovered alone.",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&h=160&q=80"
    }
  ];

  const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"></use></svg>`;
  const money = (amount) => `€${amount.toLocaleString("en-US")}`;

  // Small notification helper
  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  // Header, mobile navigation and anchor scrolling
  const header = $("#header");
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");

  function closeMenu() {
    hamburger?.classList.remove("open");
    navLinks?.classList.remove("open");
    document.body.classList.remove("menu-open");
    hamburger?.setAttribute("aria-expanded", "false");
    hamburger?.setAttribute("aria-label", "Open menu");
  }

  hamburger?.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    navLinks?.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  $$(".nav__link, .nav__mobile-cta a, .nav__cta, .hero__actions a, .footer a[href^='#']").forEach(link => {
    link.addEventListener("click", (event) => {
      const target = $(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", link.getAttribute("href"));
      }
      closeMenu();
    });
  });

  // Scroll-dependent header, back-to-top and active navigation
  const backTop = $("#backTop");
  const sections = $$("main section[id]");
  function handleScroll() {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 30);
    backTop?.classList.toggle("show", y > 600);

    let current = "home";
    sections.forEach(section => {
      if (y >= section.offsetTop - 150) current = section.id;
    });
    $$(".nav__link").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Destination cards and category filters
  const destGrid = $("#destGrid");
  function renderDestinations(filter = "all") {
    if (!destGrid) return;
    destGrid.innerHTML = destinations.map((destination, index) => `
      <article class="dest-card reveal" data-category="${destination.category}" data-index="${index}" tabindex="0" role="button" aria-label="Explore ${destination.name}">
        <img src="${destination.image}" alt="${destination.name}, ${destination.country}" loading="lazy">
        <span class="dest-card__price">From <strong>${money(destination.price)}</strong></span>
        <button class="dest-card__fav" type="button" aria-label="Save ${destination.name} to favourites" aria-pressed="false">${icon("i-star")}</button>
        <div class="dest-card__body">
          <span class="dest-card__country">${icon("i-pin")} ${destination.country}</span>
          <h3>${destination.name}</h3>
          <p class="dest-card__desc">${destination.description}</p>
          <button class="dest-card__btn" type="button" data-explore="${index}">Explore ${icon("i-arrow")}</button>
        </div>
      </article>
    `).join("");

    $$(".dest-card", destGrid).forEach(card => {
      card.addEventListener("click", (event) => {
        if (event.target.closest(".dest-card__fav")) return;
        openDestination(Number(card.dataset.index));
      });
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          if (event.target === card) {
            event.preventDefault();
            openDestination(Number(card.dataset.index));
          }
        }
      });
      $(".dest-card__fav", card)?.addEventListener("click", event => {
        event.stopPropagation();
        const button = event.currentTarget;
        const active = button.classList.toggle("active");
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("aria-label", `${active ? "Remove" : "Save"} ${destinations[Number(card.dataset.index)].name} ${active ? "from" : "to"} favourites`);
        showToast(active ? "Added to your saved destinations" : "Removed from your saved destinations");
      });
    });

    observeReveals(destGrid);
  }

  $$(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".chip").forEach(item => item.classList.toggle("active", item === chip));
      renderDestinations(chip.dataset.filter);
      $$(".dest-card", destGrid).forEach(card => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  // Destination detail modal
  const modal = $("#modal");
  function openDestination(index) {
    const destination = destinations[index];
    if (!destination || !modal) return;
    $("#modalImg").src = destination.image;
    $("#modalImg").alt = `${destination.name}, ${destination.country}`;
    $("#modalEyebrow").textContent = destination.country;
    $("#modalTitle").textContent = destination.name;
    $("#modalText").textContent = destination.description;
    $("#modalList").innerHTML = `
      <li>${icon("i-clock")} Suggested stay: ${destination.duration}</li>
      <li>${icon("i-gem")} Ideal for: ${destination.bestFor}</li>
      <li>${icon("i-check")} Handpicked stays and local experiences available</li>
    `;
    $("#modalPrice").innerHTML = `From ${money(destination.price)} <small>/ person</small>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalBook").onclick = () => {
      $("#sDest").value = `${destination.name}, ${destination.country}`;
      closeModal();
      $("#search").scrollIntoView({ behavior: "smooth", block: "center" });
      $("#sDest").focus({ preventScroll: true });
    };
    $(".modal__close", modal)?.focus();
  }

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $$("[data-close]", modal || document).forEach(element => element.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  renderDestinations();

  // Tour package cards
  const tourGrid = $("#tourGrid");
  if (tourGrid) {
    tourGrid.innerHTML = tours.map((tour, index) => `
      <article class="tour-card reveal">
        <div class="tour-card__media">
          <img src="${tour.image}" alt="${tour.destination}" loading="lazy">
          ${tour.discount ? `<span class="badge">${tour.discount}</span>` : ""}
        </div>
        <div class="tour-card__body">
          <div class="tour-card__rating">${icon("i-star")} ${tour.rating}</div>
          <div><p class="eyebrow">${tour.destination}</p><h3>${tour.title}</h3></div>
          <div class="tour-card__meta">
            <span>${icon("i-clock")} ${tour.duration}</span>
            <span>${icon("i-users")} ${tour.people}</span>
            <span>${icon("i-hotel")} 4–5 star hotel</span>
          </div>
          <div class="tour-card__foot">
            <p class="price">${tour.oldPrice ? `<del>${money(tour.oldPrice)}</del>` : ""}${money(tour.price)}<small> / person</small></p>
            <button class="btn btn--outline" type="button" data-tour="${index}">View Details</button>
          </div>
        </div>
      </article>
    `).join("");

    $$("[data-tour]", tourGrid).forEach(button => {
      button.addEventListener("click", () => {
        const tour = tours[Number(button.dataset.tour)];
        showToast(`${tour.title}: ${tour.description}`);
      });
    });
  }

  // Search form validation and results
  const searchForm = $("#search");
  const departure = $("#sDepart");
  const returning = $("#sReturn");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  if (departure) departure.min = localToday;
  if (returning) returning.min = localToday;

  departure?.addEventListener("change", () => {
    returning.min = departure.value || localToday;
    if (returning.value && returning.value < departure.value) returning.value = "";
  });

  searchForm?.addEventListener("submit", event => {
    event.preventDefault();
    const destination = $("#sDest").value.trim();
    const departDate = departure.value;
    const returnDate = returning.value;
    const travelers = $("#sTravelers").value;
    const message = $("#searchMsg");
    const errors = [];
    $$(".search__field").forEach(field => field.classList.remove("invalid"));

    if (!destination) {
      errors.push("Choose a destination.");
      $("#sDest").closest(".search__field").classList.add("invalid");
    }
    if (!departDate || departDate < localToday) {
      errors.push("Choose a valid departure date.");
      departure.closest(".search__field").classList.add("invalid");
    }
    if (!returnDate || (departDate && returnDate <= departDate)) {
      errors.push("Return date must be after departure.");
      returning.closest(".search__field").classList.add("invalid");
    }

    if (errors.length) {
      message.textContent = errors.join(" ");
      message.className = "form-msg search__msg error";
      return;
    }

    message.textContent = "Your trip details are ready. Send us a message and we'll help plan it!";
    message.className = "form-msg search__msg success";
    showToast(`Trip search: ${destination} · ${travelers} traveler(s)`);
    $("#cSubject").value = `Travel enquiry: ${destination}`;
    $("#cMessage").value = `I'd like to plan a trip to ${destination} for ${travelers} traveler(s), departing ${departDate} and returning ${returnDate}. Please contact me with options.`;
  });

  // Countdown: fixed rolling offer deadline, 14 days from first page load
  const countdownEnd = Date.now() + 14 * 24 * 60 * 60 * 1000;
  function updateCountdown() {
    let remaining = Math.max(0, countdownEnd - Date.now());
    const values = {
      cdDays: Math.floor(remaining / 86400000),
      cdHours: Math.floor((remaining % 86400000) / 3600000),
      cdMins: Math.floor((remaining % 3600000) / 60000),
      cdSecs: Math.floor((remaining % 60000) / 1000)
    };
    Object.entries(values).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = String(value).padStart(2, "0");
    });
    if (remaining === 0) {
      const offerText = $(".offer__text");
      if (offerText) offerText.textContent = "This promotional countdown has ended. Contact us to hear about our latest offers.";
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Testimonial slider
  const sliderTrack = $("#sliderTrack");
  const sliderDots = $("#sliderDots");
  let activeReview = 0;

  function renderReviews() {
    if (!sliderTrack || !sliderDots) return;
    sliderTrack.innerHTML = testimonials.map((review, index) => `
      <article class="review ${index === activeReview ? "active" : index < activeReview ? "prev" : ""}" aria-hidden="${index !== activeReview}">
        <div class="review__quote">“</div>
        <div class="review__stars" aria-label="5 out of 5 stars">${Array.from({ length: 5 }, () => icon("i-star")).join("")}</div>
        <blockquote>${review.quote}</blockquote>
        <div class="review__author">
          <img src="${review.image}" alt="${review.name}" loading="lazy">
          <div><strong>${review.name}</strong><span>${review.detail}</span></div>
        </div>
      </article>
    `).join("");
    sliderDots.innerHTML = testimonials.map((_, index) =>
      `<button type="button" class="${index === activeReview ? "active" : ""}" data-review="${index}" aria-label="Show review ${index + 1}" aria-pressed="${index === activeReview}"></button>`
    ).join("");
    $$("[data-review]", sliderDots).forEach(dot => dot.addEventListener("click", () => {
      activeReview = Number(dot.dataset.review);
      renderReviews();
    }));
  }

  function moveReview(direction) {
    activeReview = (activeReview + direction + testimonials.length) % testimonials.length;
    renderReviews();
  }
  $("#prevBtn")?.addEventListener("click", () => moveReview(-1));
  $("#nextBtn")?.addEventListener("click", () => moveReview(1));
  renderReviews();

  // Newsletter validation (demo only; no backend is connected)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $("#newsletterForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = $("#nlEmail").value.trim();
    const message = $("#nlMsg");
    form.classList.remove("invalid");
    if (!emailPattern.test(email)) {
      form.classList.add("invalid");
      message.textContent = "Please enter a valid email address.";
      message.className = "form-msg error";
      $("#nlEmail").focus();
      return;
    }
    message.textContent = "Thank you for subscribing! You'll hear from us soon.";
    message.className = "form-msg success";
    form.reset();
  });

  // Contact form validation (demo only; no backend is connected)
  const contactForm = $("#contactForm");
  contactForm?.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [
      { input: $("#cName"), label: "Name", check: value => value.length >= 2, error: "Please enter your name." },
      { input: $("#cEmail"), label: "Email", check: value => emailPattern.test(value), error: "Enter a valid email address." },
      { input: $("#cSubject"), label: "Subject", check: value => value.length >= 3, error: "Please add a subject." },
      { input: $("#cMessage"), label: "Message", check: value => value.length >= 10, error: "Please write at least 10 characters." }
    ];
    let valid = true;
    fields.forEach(field => {
      const wrapper = field.input.closest(".field");
      const error = $(".field__err", wrapper);
      const okay = field.check(field.input.value.trim());
      wrapper.classList.toggle("invalid", !okay);
      error.textContent = okay ? "" : field.error;
      if (!okay) valid = false;
    });

    const message = $("#contactMsg");
    if (!valid) {
      message.textContent = "Please check the highlighted fields and try again.";
      message.className = "form-msg field--full error";
      return;
    }
    message.textContent = "Thank you! Your message has been prepared. Our travel team will be in touch soon.";
    message.className = "form-msg field--full success";
    contactForm.reset();
  });

  // Remove inline validation errors while the user edits
  $$(".field input, .field textarea").forEach(input => {
    input.addEventListener("input", () => {
      const wrapper = input.closest(".field");
      wrapper?.classList.remove("invalid");
      const error = $(".field__err", wrapper);
      if (error) error.textContent = "";
    });
  });

  // Scroll reveal animation with IntersectionObserver
  let revealObserver;
  function observeReveals(scope = document) {
    const elements = $$(".reveal:not(.visible)", scope);
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    elements.forEach(element => revealObserver.observe(element));
  }
  observeReveals();

  // Current year in footer
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
});
