/* Yognagri Tours & Travels — site behaviour */
(function () {
  "use strict";

  // ----- Business settings: replace these placeholders with the real number (country code + number, no spaces or +) -----
  var WHATSAPP_NUMBER = "91XXXXXXXXXX";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.getElementById("main-nav");
  var yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ----- Header shadow on scroll -----
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ----- Mobile menu -----
  function setMenu(open) {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mainNav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });
  }
  if (mainNav) {
    mainNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 960) setMenu(false);
  });

  // ----- Reveal sections on scroll -----
  var revealTargets = document.querySelectorAll(
    ".service-card, .tour-card, .rental-card, .step, .why-item, .about-visual, .about-copy, .plan"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("in"); });
  }

  // ----- Booking form: pre-fill service from "Book this" buttons -----
  var form = document.getElementById("booking-form");
  var serviceSelect = document.getElementById("f-service");

  document.querySelectorAll("[data-book]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!serviceSelect) return;
      var wanted = btn.getAttribute("data-book");
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === wanted || serviceSelect.options[i].text === wanted) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    });
  });

  function showError(input, errorEl, show) {
    if (!input || !errorEl) return;
    errorEl.hidden = !show;
    input.classList.toggle("invalid", show);
    input.setAttribute("aria-invalid", String(show));
  }

  if (form) {
    var nameInput = document.getElementById("f-name");
    var phoneInput = document.getElementById("f-phone");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = nameInput.value.trim();
      var phone = phoneInput.value.replace(/[^\d]/g, "");
      if (phone.length > 10 && phone.indexOf("91") === 0) phone = phone.slice(-10);

      var nameOk = name.length >= 2;
      var phoneOk = /^[6-9]\d{9}$/.test(phone);

      showError(nameInput, document.getElementById("e-name"), !nameOk);
      showError(phoneInput, document.getElementById("e-phone"), !phoneOk);
      if (!nameOk) { nameInput.focus(); return; }
      if (!phoneOk) { phoneInput.focus(); return; }

      var people = document.getElementById("f-people").value || "1";
      var service = serviceSelect.value || "General enquiry";
      var date = document.getElementById("f-date").value || "Flexible";
      var days = document.getElementById("f-days").value || "1";
      var msg = document.getElementById("f-msg").value.trim();

      var text =
        "Hello Yognagri Tours & Travels,%0A%0A" +
        "I would like to enquire:%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Interested in: " + encodeURIComponent(service) + "%0A" +
        "Travellers / riders: " + encodeURIComponent(people) + "%0A" +
        "Start date: " + encodeURIComponent(date) + "%0A" +
        "Number of days: " + encodeURIComponent(days) +
        (msg ? "%0ANotes: " + encodeURIComponent(msg) : "");

      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text, "_blank", "noopener");
    });

    [nameInput, phoneInput].forEach(function (input) {
      input.addEventListener("input", function () {
        input.classList.remove("invalid");
        var errId = input === nameInput ? "e-name" : "e-phone";
        document.getElementById(errId).hidden = true;
      });
    });
  }
})();
