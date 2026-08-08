(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var MENU = [
    { name: "Puchka (Panipuri)", desc: "Crisp semolina shells, spiced tamarind water, potato-chana filling.", price: 99, category: "starters", img: "images/puchka.jpg", gradient: "linear-gradient(140deg, #2a1d12, #6b3a1f)", tag: "Street classic", veg: true },
    { name: "Fish Fry (Bhetki)", desc: "Mustard-marinated bhetki, semolina crust, mint chutney on the side.", price: 149, category: "starters", img: "images/fish-fry.jpg", gradient: "linear-gradient(140deg, #1d2a2e, #3f6b6b)", tag: "Bestseller", veg: false },
    { name: "Veg Cutlet", desc: "Golden pan-fried potato cutlet with caramelised onion and green chilli.", price: 89, category: "starters", img: "images/veg-cutlet.jpg", gradient: "linear-gradient(140deg, #3a2516, #8a5a2b)", tag: "Veg", veg: true },
    { name: "Chicken Pakora", desc: "Coriander-laced chicken bites, gram flour batter, fried to order.", price: 119, category: "starters", img: "images/chicken-pakora.jpg", gradient: "linear-gradient(140deg, #3d1f1f, #7a3b2e)", tag: "Spicy", veg: false },
    { name: "Kosha Mangsho", desc: "Slow-braised mutton in caramelised onions and whole spices, 4-hour cook.", price: 299, category: "mains", img: "images/kosha-mangsho.jpg", gradient: "linear-gradient(140deg, #331a12, #8a3d1f)", tag: "Signature", veg: false },
    { name: "Chingri Malaikari", desc: "Prawns in a silky coconut-almond gravy, scented with cardamom.", price: 349, category: "mains", img: "images/chingri-malaikari.jpg", gradient: "linear-gradient(140deg, #241d2e, #5b4a7a)", tag: "Chef's pick", veg: false },
    { name: "Shorshe Ilish", desc: "Hilsa steamed in mustard paste and green chillies, mustard oil finish.", price: 429, category: "mains", img: "images/shorshe-ilish.jpg", gradient: "linear-gradient(140deg, #1f2b1d, #4a6b3f)", tag: "Seasonal", veg: false },
    { name: "Bengali Thali", desc: "Dal, rice, two veg, fish curry, chutney and papad — the full spread.", price: 249, category: "mains", img: "images/bengali-thali.jpg", gradient: "linear-gradient(140deg, #3d2016, #9a5a20)", tag: "House platter", veg: false },
    { name: "Kolkata Biryani", desc: "Awadhi-style with potato and egg, fragrant with rose water and saffron.", price: 279, category: "mains", img: "images/kolkata-biryani.jpg", gradient: "linear-gradient(140deg, #38260f, #8a6a1f)", tag: "Bestseller", veg: false },
    { name: "Dal Tadka", desc: "Toor dal tempered with ghee, cumin and dried red chilli.", price: 129, category: "mains", img: "images/dal-tadka.jpg", gradient: "linear-gradient(140deg, #3d2f12, #7a6a2b)", tag: "Veg", veg: true },
    { name: "Roshogolla", desc: "Spongy cottage-cheese balls in light rose syrup, served chilled.", price: 79, category: "desserts", img: "images/roshogolla.jpg", gradient: "linear-gradient(140deg, #331d26, #8a3f5b)", tag: "House recipe", veg: true },
    { name: "Mishti Doi", desc: "Caramelised milk set in earthen pots, aged for 24 hours.", price: 89, category: "desserts", img: "images/mishti-doi.jpg", gradient: "linear-gradient(140deg, #3a2212, #9a6a2a)", tag: "Signature", veg: true },
    { name: "Payesh", desc: "Kheer of slow-reduced milk, gobindobhog rice, dates and cashew.", price: 99, category: "desserts", img: "images/payesh.jpg", gradient: "linear-gradient(140deg, #2e2a1a, #7a6a3f)", tag: "Festive", veg: true },
    { name: "Gulab Jamun", desc: "Khoya dumplings in rose-cardamom syrup, warm and gooey.", price: 89, category: "desserts", img: "images/gulab-jamun.jpg", gradient: "linear-gradient(140deg, #3d1d14, #8a4a2a)", tag: "Veg", veg: true },
    { name: "Masala Chai", desc: "Kadak tea brewed with ginger, cardamom and a hint of clove.", price: 39, category: "drinks", img: "images/masala-chai.jpg", gradient: "linear-gradient(140deg, #2a1a10, #5b3a22)", tag: "Morning ritual", veg: true },
    { name: "Mango Lassi", desc: "Thick-set yogurt whipped with Alphonso mango and saffron.", price: 89, category: "drinks", img: "images/mango-lassi.jpg", gradient: "linear-gradient(140deg, #3d2a10, #b57a1f)", tag: "Cooling", veg: true },
    { name: "Nolen Gur Shake", desc: "Seasonal date-palm jaggery blended with fresh milk and ice.", price: 119, category: "drinks", img: "images/nolen-gur-shake.jpg", gradient: "linear-gradient(140deg, #2a1d10, #6b4a1a)", tag: "Limited time", veg: true },
    { name: "Tamarind Cooler", desc: "Imli, jaggery, black salt and mint over crushed ice.", price: 59, category: "drinks", img: "images/tamarind-cooler.jpg", gradient: "linear-gradient(140deg, #2e1d12, #7a4a2a)", tag: "Refresher", veg: true }
  ];

  var GALLERY = [
    { caption: "The clay pot that started it all", img: "images/gallery/kitchen-pot.jpg", gradient: "linear-gradient(140deg, #3d2016, #8a5a20)", size: "tall wide" },
    { caption: "Morning spice toasting", img: "images/gallery/spices.jpg", gradient: "linear-gradient(140deg, #3d1d14, #a04028)", size: "" },
    { caption: "Biryani, straight off the flame", img: "images/gallery/biryani-pot.jpg", gradient: "linear-gradient(140deg, #38260f, #8a6a1f)", size: "" },
    { caption: "Market haul, 6 AM", img: "images/gallery/market.jpg", gradient: "linear-gradient(140deg, #24301a, #4a6b2f)", size: "" },
    { caption: "Rotis, fresh from the tandoor", img: "images/gallery/roti.jpg", gradient: "linear-gradient(140deg, #2e221a, #6b4a2e)", size: "" },
    { caption: "Sweets cooling in the pantry", img: "images/gallery/sweets.jpg", gradient: "linear-gradient(140deg, #331d26, #8a3f5b)", size: "" },
    { caption: "Chai for the regulars", img: "images/gallery/chai.jpg", gradient: "linear-gradient(140deg, #2a1a10, #5b3a22)", size: "" },
    { caption: "Sunday lunch rush", img: "images/gallery/lunch-rush.jpg", gradient: "linear-gradient(140deg, #241d2e, #5b4a7a)", size: "" },
    { caption: "The courtyard, lit for evening", img: "images/gallery/courtyard-night.jpg", gradient: "linear-gradient(140deg, #121a26, #3f5b7a)", size: "" },
    { caption: "A first bite of the thali", img: "images/gallery/first-bite.jpg", gradient: "linear-gradient(140deg, #33260f, #7a6a2b)", size: "" }
  ];

  var menuGrid = document.getElementById("menu-grid");
  var galleryGrid = document.getElementById("gallery-grid");

  function photoStyle(item) {
    return "linear-gradient(180deg, rgba(18, 12, 7, 0.2), rgba(18, 12, 7, 0.2)), url('" + item.img + "') center / cover, " + item.gradient;
  }

  function metaLabel(dish) {
    if (dish.category === "desserts") {
      return '<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3M12 8v3M17 8v3"/><path d="M7 4h.01M12 4h.01M17 4h.01"/></svg> Dessert';
    }
    if (dish.category === "drinks") {
      return '<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg> Drinks';
    }
    return dish.veg
      ? '<span class="food-dot is-veg" aria-hidden="true"></span> Pure veg'
      : '<span class="food-dot is-nonveg" aria-hidden="true"></span> Non-veg';
  }

  function dishCard(dish) {
    var el = document.createElement("article");
    el.className = "dish reveal is-visible";
    el.dataset.category = dish.category;
    el.innerHTML =
      '<div class="dish-thumb" style="background:' + photoStyle(dish) + '">' +
      '<span class="dish-tag">' + dish.tag + "</span></div>" +
      '<div class="dish-body">' +
      '<div class="dish-top"><h3 class="dish-name">' + dish.name + '</h3><span class="dish-price">₹' + dish.price + "</span></div>" +
      '<p class="dish-desc">' + dish.desc + "</p>" +
      '<div class="dish-meta"><span>' + metaLabel(dish) + "</span></div>" +
      "</div>";
    return el;
  }

  MENU.forEach(function (dish) {
    menuGrid.appendChild(dishCard(dish));
  });

  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var hideTimers = new Map();

  function applyFilter(filter) {
    var cards = Array.prototype.slice.call(menuGrid.querySelectorAll(".dish"));
    var visible = [];
    cards.forEach(function (card) {
      var show = filter === "all" || card.dataset.category === filter;
      if (show) {
        visible.push(card);
        card.classList.remove("is-hiding");
        clearTimeout(hideTimers.get(card));
        hideTimers.delete(card);
        card.style.display = "";
      } else if (card.style.display !== "none") {
        card.classList.add("is-hiding");
        hideTimers.set(card, setTimeout(function () {
          card.style.display = "none";
        }, 260));
      }
    });
    var existing = menuGrid.querySelector(".empty-state");
    if (visible.length === 0) {
      if (!existing) {
        var empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "Nothing here yet — check back after the next market run.";
        menuGrid.appendChild(empty);
      }
    } else if (existing) {
      existing.remove();
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      applyFilter(btn.dataset.filter);
    });
    btn.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var index = filterButtons.indexOf(btn);
      var next = filterButtons[(index + (event.key === "ArrowRight" ? 1 : filterButtons.length - 1)) % filterButtons.length];
      next.focus();
      next.click();
    });
  });

  GALLERY.forEach(function (item) {
    var el = document.createElement("button");
    el.className = "gallery-tile " + item.size;
    el.style.background = photoStyle(item);
    el.dataset.caption = item.caption;
    el.dataset.gradient = item.gradient;
    el.setAttribute("aria-label", "Open: " + item.caption);
    galleryGrid.appendChild(el);
  });

  var lightbox = document.getElementById("lightbox");
  var lightboxTile = document.getElementById("lightbox-tile");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lightboxIndex = 0;
  var lastFocused = null;
  var tiles = Array.prototype.slice.call(galleryGrid.children);

  function openLightbox(index) {
    lastFocused = document.activeElement;
    lightboxIndex = index;
    var item = GALLERY[index];
    lightboxTile.style.background = photoStyle(item);
    lightboxTile.textContent = "";
    lightboxCaption.textContent = item.caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function stepLightbox(delta) {
    openLightbox((lightboxIndex + delta + GALLERY.length) % GALLERY.length);
  }

  galleryGrid.addEventListener("click", function (event) {
    var tile = event.target.closest(".gallery-tile");
    if (tile) openLightbox(tiles.indexOf(tile));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", function () { stepLightbox(-1); });
  document.getElementById("lightbox-next").addEventListener("click", function () { stepLightbox(1); });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener("keydown", function (event) {
    if (event.key !== "Tab" || !lightbox.classList.contains("is-open")) return;
    var focusables = [lightboxClose, document.getElementById("lightbox-prev"), document.getElementById("lightbox-next")];
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  var header = document.getElementById("site-header");
  var toTop = document.getElementById("to-top");
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    toTop.classList.toggle("is-visible", window.scrollY > 600);
    var sections = ["about", "menu", "gallery", "stories", "visit"];
    var current = "";
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 140) current = id;
    });
    Array.prototype.slice.call(document.querySelectorAll(".nav-links a")).forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  navToggle.addEventListener("click", function () {
    var open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-open", !open);
  });

  Array.prototype.slice.call(navLinks.querySelectorAll("a")).forEach(function (link) {
    link.addEventListener("click", function () {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
  });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  Array.prototype.slice.call(document.querySelectorAll(".reveal")).forEach(function (el) {
    revealObserver.observe(el);
  });

  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      countObserver.unobserve(entry.target);
      var el = entry.target;
      var target = parseInt(el.dataset.count, 10) || 0;
      var duration = 1400;
      var start = null;
      function tick(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });

  Array.prototype.slice.call(document.querySelectorAll("[data-count]")).forEach(function (el) {
    countObserver.observe(el);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  var booking = document.getElementById("booking");
  var bookingStatus = document.getElementById("booking-status");
  var today = new Date().toISOString().split("T")[0];
  var dateInput = document.getElementById("date");
  dateInput.setAttribute("min", today);

  function openDatePicker() {
    try {
      if (typeof dateInput.showPicker === "function") {
        dateInput.showPicker();
      } else {
        dateInput.focus();
      }
    } catch (err) {
      dateInput.focus();
    }
  }

  document.getElementById("date-open").addEventListener("click", openDatePicker);
  dateInput.addEventListener("click", openDatePicker);

  var confirmModal = document.getElementById("confirm");
  var confirmDone = document.getElementById("confirm-done");
  var confirmName = document.getElementById("confirm-name");
  var confirmGuests = document.getElementById("confirm-guests");
  var confirmDate = document.getElementById("confirm-date");
  var confirmTime = document.getElementById("confirm-time");
  var confirmLastFocused = null;

  function openConfirm() {
    confirmLastFocused = document.activeElement;
    confirmModal.classList.add("is-open");
    confirmModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    confirmDone.focus();
  }

  function closeConfirm() {
    confirmModal.classList.remove("is-open");
    confirmModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (confirmLastFocused && confirmLastFocused.focus) confirmLastFocused.focus();
  }

  confirmDone.addEventListener("click", closeConfirm);

  confirmModal.addEventListener("click", function (event) {
    if (event.target === confirmModal) closeConfirm();
  });

  document.addEventListener("keydown", function (event) {
    if (!confirmModal.classList.contains("is-open")) return;
    if (event.key === "Escape") closeConfirm();
    if (event.key === "Tab") {
      var focusables = [confirmDone];
      if (event.shiftKey) {
        event.preventDefault();
        confirmDone.focus();
      } else {
        event.preventDefault();
        confirmDone.focus();
      }
    }
  });

  var bookingFields = [
    { el: document.getElementById("name"), error: "name-error", msg: "Please enter your name.", phone: false },
    { el: document.getElementById("phone"), error: "phone-error", msg: "Please enter a valid 10-digit phone number.", phone: true },
    { el: document.getElementById("guests"), error: "guests-error", msg: "Please select the number of guests.", phone: false },
    { el: document.getElementById("date"), error: "date-error", msg: "Please choose a date.", phone: false },
    { el: document.getElementById("time"), error: "time-error", msg: "Please select a time.", phone: false }
  ];

  function isValidField(field) {
    var value = field.el.value.trim();
    if (field.phone) return value.replace(/\D/g, "").length >= 10;
    return value !== "";
  }

  function setFieldError(field) {
    field.el.classList.add("is-invalid");
    var errorEl = document.getElementById(field.error);
    if (errorEl) {
      errorEl.textContent = field.msg;
      errorEl.hidden = false;
    }
  }

  function clearFieldError(field) {
    field.el.classList.remove("is-invalid");
    var errorEl = document.getElementById(field.error);
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  bookingFields.forEach(function (field) {
    field.el.addEventListener("input", function () {
      if (isValidField(field)) clearFieldError(field);
    });
    field.el.addEventListener("change", function () {
      if (isValidField(field)) clearFieldError(field);
    });
  });

  booking.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = null;
    bookingFields.forEach(function (field) {
      if (isValidField(field)) {
        clearFieldError(field);
      } else {
        setFieldError(field);
        if (!firstInvalid) firstInvalid = field.el;
      }
    });
    if (firstInvalid) {
      bookingStatus.textContent = "Please complete the highlighted fields to book your table.";
      firstInvalid.focus();
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    var guestCount = document.getElementById("guests").value;
    var dateValue = document.getElementById("date").value;
    var prettyDate = new Date(dateValue + "T00:00:00");
    var dateLabel = isNaN(prettyDate) ? dateValue : prettyDate.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    confirmName.textContent = document.getElementById("name").value.trim();
    confirmGuests.textContent = guestCount + (guestCount === "1" ? " guest" : " guests");
    confirmDate.textContent = dateLabel;
    confirmTime.textContent = document.getElementById("time").value;
    bookingStatus.textContent = "Request sent — see you soon! We'll call you to confirm.";
    var btn = booking.querySelector("button[type='submit']");
    btn.textContent = "Request sent";
    btn.disabled = true;
    openConfirm();
  });
})();
