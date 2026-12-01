/* Viatorem — interactions. No build step.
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

  var DEFAULT_DEMO_CONTEXT =
    "Get a custom teardown of your current AI search visibility and a 6-month agentic pipeline roadmap.";

  /* Built only from copy already on the live page. SERVICE_DETAILS was referenced
     in the live script but never defined, so the live drawer never updated. */
  var SERVICE_DETAILS = [
    {
      tag: "ACTIVE TELEMETRY // MODULE 01",
      title: "Generative Engine Optimization (GEO)",
      desc: "Includes LLM prompt share-of-voice tracking, schema knowledge-graph injection, and high-authority digital PR placements tuned for AI retrieval models."
    },
    {
      tag: "MODULE 02 // CRO",
      title: "Agentic Conversion Architecture",
      desc: "Dynamic landing environments that adapt messaging, interactive ROI calculators, and social proof in real time based on visitor intent and referral vector."
    },
    {
      tag: "MODULE 03 // CONTENT",
      title: "Programmatic Authority Clusters",
      desc: "Human-verified, data-rich comparison matrices and interactive tools built to capture high-intent buyer queries before competitors even detect the trend."
    },
    {
      tag: "MODULE 04 // PIPELINE",
      title: "Autonomous Outbound & Signal Loops",
      desc: "Connect dark-social AI mentions and anonymous account visits directly to personalized executive briefing flows and CRM pipeline triggers."
    }
  ];

  var selectedTriggers = new Set(["AI Search & GEO Dominance"]);

  var dlg = document.getElementById("demo");
  var form = document.getElementById("demo-form");
  var status = document.getElementById("demo-status");
  var contextEl = document.getElementById("demo-modal-context");

  function openDemo(customContext) {
    if (status) status.textContent = "";
    if (contextEl) {
      contextEl.textContent = customContext || DEFAULT_DEMO_CONTEXT;
    }
    if (!dlg) return;
    if (dlg.showModal) {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute("open", "");
    }
    var email = document.getElementById("demo-email");
    if (email) email.focus();
  }

  window.openDemo = openDemo;

  document.querySelectorAll("[data-open-demo]").forEach(function (b) {
    b.addEventListener("click", function () {
      openDemo();
    });
  });

  if (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && dlg && dlg.open && typeof dlg.close === "function") {
      dlg.close();
    }
  });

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
          "mailto:" +
          CONTACT_EMAIL +
          "?subject=" +
          encodeURIComponent("Book Your Viatorem Demo") +
          "&body=" +
          encodeURIComponent(body);
        status.textContent = "Your email app should open with the request ready to send.";
      } else {
        status.textContent = "This form is not connected yet.";
      }
    });
  }

  /* Forecaster — formulas copied exactly from the live site. */
  function updateTripForecaster() {
    var visitorsInput = document.getElementById("visitors-slider");
    var acvInput = document.getElementById("acv-slider");
    if (!visitorsInput || !acvInput) return;

    var visitors = Number(visitorsInput.value);
    var acv = Number(acvInput.value);

    // +148% organic & AI lift => 2.48x monthly visits
    var projectedVisits = Math.round(visitors * 2.48);
    // 3.8% agentic CRO rate
    var qualifiedLeads = Math.round(projectedVisits * 0.038);
    // Verified 6-month pipeline calibration (matches $424,100 at 20,000 visitors & $1,500 ACV)
    var sixMonthPipeline = Math.round((qualifiedLeads * acv * 0.14999) / 100) * 100;

    document.getElementById("visitors-display").textContent =
      visitors >= 150000 ? "150,000+" : visitors.toLocaleString();
    document.getElementById("acv-display").textContent =
      acv >= 10000 ? "$10,000+" : "$" + acv.toLocaleString();
    document.getElementById("projected-visits").textContent = projectedVisits.toLocaleString();
    document.getElementById("projected-leads").textContent = qualifiedLeads.toLocaleString();
    document.getElementById("projected-pipeline").textContent = "$" + sixMonthPipeline.toLocaleString();
  }

  function lockInForecastPlan() {
    var pipeline = document.getElementById("projected-pipeline")
      ? document.getElementById("projected-pipeline").textContent
      : "$424,100";
    var visits = document.getElementById("projected-visits")
      ? document.getElementById("projected-visits").textContent
      : "49,600";
    openDemo(
      "Locking in your 6-month trajectory: " +
        visits +
        " projected monthly visits and " +
        pipeline +
        " estimated pipeline added."
    );
  }

  var visitorsSlider = document.getElementById("visitors-slider");
  var acvSlider = document.getElementById("acv-slider");
  if (visitorsSlider) visitorsSlider.addEventListener("input", updateTripForecaster);
  if (acvSlider) acvSlider.addEventListener("input", updateTripForecaster);
  var lockBtn = document.getElementById("lock-in-plan");
  if (lockBtn) lockBtn.addEventListener("click", lockInForecastPlan);

  function inspectService(idx) {
    var item = SERVICE_DETAILS[idx];
    if (!item) return;
    var tag = document.getElementById("service-detail-tag");
    var title = document.getElementById("service-detail-title");
    var desc = document.getElementById("service-detail-desc");
    if (tag) tag.textContent = item.tag;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    document.querySelectorAll("[data-inspect]").forEach(function (btn) {
      var on = String(idx) === btn.getAttribute("data-inspect");
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      var card = btn.closest(".service-card");
      if (card) card.classList.toggle("is-active", on);
    });
  }

  document.querySelectorAll("[data-inspect]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      inspectService(Number(btn.getAttribute("data-inspect")));
      var box = document.getElementById("service-detail");
      var root = document.getElementById("window-body");
      if (box && root) {
        var boxTop = box.getBoundingClientRect().top;
        var rootRect = root.getBoundingClientRect();
        if (boxTop > rootRect.bottom - 80 || boxTop < rootRect.top) {
          var top = boxTop - rootRect.top + root.scrollTop - 12;
          root.scrollTo({
            top: Math.max(0, top),
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
          });
        }
      }
    });
  });

  document.querySelectorAll("[data-inspect-link]").forEach(function (a) {
    a.addEventListener("click", function () {
      inspectService(Number(a.getAttribute("data-inspect-link")));
    });
  });

  inspectService(0);

  function synthesizeDossier() {
    var box = document.getElementById("dossier-summary");
    var hashEl = document.getElementById("dossier-hash");
    if (!box) return;
    var items = Array.from(selectedTriggers);
    box.innerHTML = items
      .map(function (item) {
        return "<div>• " + item + "</div>";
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

  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* In-window section navigation */
  var scrollRoot = document.getElementById("window-body");
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.menubar a[href^="#"], .footer-nav a[href^="#"]')
  );

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToTarget(id) {
    if (!scrollRoot) return;
    var behavior = reducedMotion() ? "auto" : "smooth";
    if (!id || id === "top") {
      scrollRoot.scrollTo({ top: 0, behavior: behavior });
      return;
    }
    var el = document.getElementById(id);
    if (!el) return;
    var offset = 12;
    var top = el.getBoundingClientRect().top - scrollRoot.getBoundingClientRect().top + scrollRoot.scrollTop - offset;
    scrollRoot.scrollTo({ top: Math.max(0, top), behavior: behavior });
  }

  function setCurrent(id) {
    document.querySelectorAll(".menubar a[href^='#']").forEach(function (a) {
      var match = a.getAttribute("href") === "#" + id;
      if (match) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var href = a.getAttribute("href") || "";
      var id = href.slice(1);
      if (!id) return;
      if (!document.getElementById(id) && id !== "top") return;
      e.preventDefault();
      scrollToTarget(id);
      if (history.replaceState) history.replaceState(null, "", href);
    });
  });

  var sectionIds = ["services", "company", "pricing", "forecaster"];
  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (scrollRoot && "IntersectionObserver" in window && sections.length) {
    var ratios = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          ratios[entry.target.id] = entry.intersectionRatio;
        });
        var best = "";
        var bestRatio = 0;
        sectionIds.forEach(function (id) {
          var r = ratios[id] || 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        });
        setCurrent(bestRatio > 0 ? best : "");
      },
      {
        root: scrollRoot,
        threshold: [0, 0.15, 0.3, 0.5, 0.7, 1],
        rootMargin: "-10% 0px -45% 0px"
      }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  if (location.hash) {
    var initial = location.hash.slice(1);
    requestAnimationFrame(function () {
      scrollToTarget(initial);
    });
  }
})();
