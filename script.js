/* Viatorem — interactions. No build step, no dependencies.
 *
 * ---- SET ONE OF THESE BEFORE GOING LIVE ----
 * FORM_ENDPOINT: a form service URL that accepts a POST (Formspree, Basin, Getform, Netlify, or your own).
 * CONTACT_EMAIL: used as a mailto: fallback when no endpoint is set.
 * If both are empty the form will say it is not connected, and will NOT pretend the request was sent.
 */
var FORM_ENDPOINT = "";
var CONTACT_EMAIL = "";

(function () {
  "use strict";

  var doc = document.documentElement;
  var motionOK = window.matchMedia && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  function $(id) {
    return document.getElementById(id);
  }

  var DEFAULT_DEMO_CONTEXT =
    "Get a custom teardown of your current AI search visibility and a 6-month agentic pipeline roadmap.";

  /* Built only from copy already on the live page. SERVICE_DETAILS was referenced
     in the live script but never defined, so the live drawer never updated. */
  var SERVICE_DETAILS = [
    {
      title: "Generative Engine Optimization (GEO)",
      desc: "Includes LLM prompt share-of-voice tracking, schema knowledge-graph injection, and high-authority digital PR placements tuned for AI retrieval models."
    },
    {
      title: "Agentic Conversion Architecture",
      desc: "Dynamic landing environments that adapt messaging, interactive ROI calculators, and social proof in real time based on visitor intent and referral vector."
    },
    {
      title: "Programmatic Authority Clusters",
      desc: "Human-verified, data-rich comparison matrices and interactive tools built to capture high-intent buyer queries before competitors even detect the trend."
    },
    {
      title: "Autonomous Outbound & Signal Loops",
      desc: "Connect dark-social AI mentions and anonymous account visits directly to personalized executive briefing flows and CRM pipeline triggers."
    }
  ];

  var selectedTriggers = new Set(["AI Search & GEO Dominance"]);

  /* ---------- Demo dialog ---------- */

  var dlg = $("demo");
  var form = $("demo-form");
  var status = $("demo-status");
  var contextEl = $("demo-modal-context");
  var lastFocus = null;

  function focusables() {
    return Array.prototype.filter.call(
      dlg.querySelectorAll("button, [href], input:not([tabindex='-1']), select, textarea, [tabindex]:not([tabindex='-1'])"),
      function (el) {
        return !el.disabled && el.offsetParent !== null;
      }
    );
  }

  function openDemo(customContext) {
    if (status) status.textContent = "";
    if (contextEl) contextEl.textContent = customContext || DEFAULT_DEMO_CONTEXT;
    if (!dlg) return;
    lastFocus = document.activeElement;
    if (typeof dlg.showModal === "function") {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute("open", "");
    }
    doc.classList.add("dialog-open");
    var email = $("demo-email");
    if (email) email.focus();
  }

  function closeDemo() {
    if (!dlg) return;
    if (typeof dlg.close === "function") {
      if (dlg.open) dlg.close();
    } else {
      dlg.removeAttribute("open");
      onClosed();
    }
  }

  function onClosed() {
    doc.classList.remove("dialog-open");
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  }

  window.openDemo = openDemo;

  document.querySelectorAll("[data-open-demo]").forEach(function (b) {
    b.addEventListener("click", function () {
      openDemo();
    });
  });

  if (dlg) {
    dlg.addEventListener("close", onClosed);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) {
        var r = dlg.getBoundingClientRect();
        var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) closeDemo();
      }
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDemo();
        return;
      }
      if (e.key !== "Tab") return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.email.value.trim();
      var site = form.website.value.trim();
      var fax = form.company_fax;
      if (fax && fax.value) return;
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !site) {
        status.textContent = "Please enter a valid email and your website.";
        return;
      }
      var context = contextEl ? contextEl.textContent : DEFAULT_DEMO_CONTEXT;
      var plan = Array.from(selectedTriggers).join(", ");
      if (FORM_ENDPOINT) {
        status.textContent = "Sending...";
        fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            email: email,
            website: site,
            context: context,
            plan: plan,
            source: "Book Your Viatorem Demo"
          })
        })
          .then(function (r) {
            if (!r.ok) throw new Error("bad status");
            status.textContent = "Thank you. We received your request and will reply by email.";
            form.reset();
          })
          .catch(function () {
            status.textContent = "Sorry, that did not go through. Please try again in a moment.";
          });
      } else if (CONTACT_EMAIL) {
        var body = email + "\n" + site + "\n" + context + "\n" + plan;
        window.location.href =
          "mailto:" + CONTACT_EMAIL +
          "?subject=" + encodeURIComponent("Book Your Viatorem Demo") +
          "&body=" + encodeURIComponent(body);
        status.textContent = "Your email app should open with the request ready to send.";
      } else {
        status.textContent = "This form is not connected yet.";
      }
    });
  }

  /* ---------- Forecaster — formulas copied exactly from the live site ---------- */

  var visitorsSlider = $("visitors-slider");
  var acvSlider = $("acv-slider");

  function paintRange(input) {
    var min = Number(input.min);
    var max = Number(input.max);
    var pct = ((Number(input.value) - min) / (max - min)) * 100;
    input.style.setProperty("--pct", pct.toFixed(2) + "%");
  }

  function updateTripForecaster() {
    if (!visitorsSlider || !acvSlider) return;

    var visitors = Number(visitorsSlider.value);
    var acv = Number(acvSlider.value);

    // +148% organic & AI lift => 2.48x monthly visits
    var projectedVisits = Math.round(visitors * 2.48);
    // 3.8% agentic CRO rate
    var qualifiedLeads = Math.round(projectedVisits * 0.038);
    // Verified 6-month pipeline calibration (matches $424,100 at 20,000 visitors & $1,500 ACV)
    var sixMonthPipeline = Math.round((qualifiedLeads * acv * 0.14999) / 100) * 100;

    var visitorsText = visitors >= 150000 ? "150,000+" : visitors.toLocaleString("en-US");
    var acvText = acv >= 10000 ? "$10,000+" : "$" + acv.toLocaleString("en-US");

    $("visitors-display").textContent = visitorsText;
    $("acv-display").textContent = acvText;
    visitorsSlider.setAttribute("aria-valuetext", visitorsText);
    acvSlider.setAttribute("aria-valuetext", acvText);
    paintRange(visitorsSlider);
    paintRange(acvSlider);

    $("projected-visits").textContent = projectedVisits.toLocaleString("en-US");
    $("projected-leads").textContent = qualifiedLeads.toLocaleString("en-US");
    $("projected-pipeline").textContent = "$" + sixMonthPipeline.toLocaleString("en-US");
  }

  function lockInForecastPlan() {
    var pipeline = $("projected-pipeline") ? $("projected-pipeline").textContent : "$424,100";
    var visits = $("projected-visits") ? $("projected-visits").textContent : "49,600";
    openDemo(
      "Locking in your 6-month trajectory: " +
        visits +
        " projected monthly visits and " +
        pipeline +
        " estimated pipeline added."
    );
  }

  if (visitorsSlider) visitorsSlider.addEventListener("input", updateTripForecaster);
  if (acvSlider) acvSlider.addEventListener("input", updateTripForecaster);
  var lockBtn = $("lock-in-plan");
  if (lockBtn) lockBtn.addEventListener("click", lockInForecastPlan);

  /* ---------- Services ---------- */

  var detailBox = $("service-detail");

  function inspectService(idx, animate) {
    var item = SERVICE_DETAILS[idx];
    if (!item) return;
    var title = $("service-detail-title");
    var desc = $("service-detail-desc");
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    document.querySelectorAll("[data-inspect]").forEach(function (btn) {
      var on = String(idx) === btn.getAttribute("data-inspect");
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      var card = btn.closest(".service-card");
      if (card) card.classList.toggle("is-active", on);
    });
    if (animate && motionOK && detailBox) {
      detailBox.classList.remove("is-updating");
      void detailBox.offsetWidth;
      detailBox.classList.add("is-updating");
    }
  }

  document.querySelectorAll("[data-inspect]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      inspectService(Number(btn.getAttribute("data-inspect")), true);
      if (detailBox) detailBox.scrollIntoView({ behavior: motionOK ? "smooth" : "auto", block: "nearest" });
    });
  });

  document.querySelectorAll("[data-inspect-link]").forEach(function (a) {
    a.addEventListener("click", function () {
      inspectService(Number(a.getAttribute("data-inspect-link")), false);
    });
  });

  inspectService(0, false);

  /* ---------- Pricing dossier ---------- */

  function synthesizeDossier() {
    var box = $("dossier-summary");
    var hashEl = $("dossier-hash");
    if (!box) return;
    var items = Array.from(selectedTriggers);
    box.innerHTML = items
      .map(function (item) {
        return "<div>• " + item.replace(/&/g, "&amp;") + "</div>";
      })
      .join("");
    var hash = 4100 + items.length * 1337;
    if (hashEl) hashEl.textContent = "HASH: #VC-" + hash;
  }

  document.querySelectorAll(".trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var label = btn.getAttribute("data-trigger");
      if (selectedTriggers.has(label)) {
        if (selectedTriggers.size > 1) {
          selectedTriggers.delete(label);
          btn.classList.remove("is-on");
          btn.setAttribute("aria-pressed", "false");
        }
      } else {
        selectedTriggers.add(label);
        btn.classList.add("is-on");
        btn.setAttribute("aria-pressed", "true");
      }
      synthesizeDossier();
    });
  });

  synthesizeDossier();
  updateTripForecaster();

  var yearEl = $("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Current section (menu bar + rail) ---------- */

  if ("IntersectionObserver" in window) {
    var ids = ["forecaster", "services", "company", "pricing"];
    var navLinks = document.querySelectorAll("[data-nav]");
    var railLinks = document.querySelectorAll("[data-rail]");
    var visible = {};

    function setCurrent(id) {
      navLinks.forEach(function (a) {
        if (a.getAttribute("data-nav") === id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      railLinks.forEach(function (a) {
        a.classList.toggle("is-current", a.getAttribute("data-rail") === id);
      });
    }

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          visible[en.target.id] = en.isIntersecting;
        });
        var current = null;
        ids.forEach(function (id) {
          if (visible[id]) current = id;
        });
        setCurrent(current);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach(function (id) {
      var el = $(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Reveal on scroll: only below-the-fold, only with motion allowed ---------- */

  if (motionOK && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".section > *, .site-footer > div");
    var vh = window.innerHeight;
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          el.classList.remove("reveal-pending");
          revealObserver.unobserve(el);
          setTimeout(function () {
            el.classList.remove("reveal-ready");
          }, 600);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh) return;
      el.classList.add("reveal-pending", "reveal-ready");
      revealObserver.observe(el);
    });
    window.addEventListener("beforeprint", function () {
      document.querySelectorAll(".reveal-pending").forEach(function (el) {
        el.classList.remove("reveal-pending");
      });
    });
  }
})();
