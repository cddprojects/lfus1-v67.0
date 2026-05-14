(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector("[data-nav-toggle]");
  var yearEl = document.querySelector("[data-year]");
  var form = document.getElementById("lead-form");
  var formStatus = document.querySelector("[data-form-status]");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      setNavOpen(open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });
  }

  document.querySelectorAll("[data-accordion] .faq__trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      document.querySelectorAll("[data-accordion] .faq__trigger").forEach(function (other) {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        var oid = other.getAttribute("aria-controls");
        var op = oid ? document.getElementById(oid) : null;
        if (op) {
          op.hidden = true;
        }
      });

      var next = !expanded;
      btn.setAttribute("aria-expanded", next ? "true" : "false");
      if (panel) {
        panel.hidden = !next;
      }
    });
  });

  if (form && formStatus) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formStatus.hidden = false;
      formStatus.classList.remove("is-error");

      if (!form.checkValidity()) {
        formStatus.textContent = "Please complete all required fields, including consent, so we can review your submission.";
        formStatus.classList.add("is-error");
        return;
      }

      var data = new FormData(form);
      var payload = {};
      data.forEach(function (value, key) {
        if (payload[key]) {
          payload[key] = String(payload[key]) + ", " + String(value);
        } else {
          payload[key] = value;
        }
      });

      console.log("[Gather Node lead demo]", payload);

      formStatus.textContent = "Thank you. Redirecting you to our confirmation page…";
      window.location.href = "thank-you/";
    });
  }
})();
