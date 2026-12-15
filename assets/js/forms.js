/*
 * Formulieren (contact + offerte) zonder Webflow.
 * Verstuurt via FormSubmit (https://formsubmit.co) naar FORM_ENDPOINT.
 * Ander formulierdienst gebruiken (bv. Formspree)? Vervang enkel FORM_ENDPOINT.
 */
(function () {
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/info@beeldatelier.com";

  function show(el, on) { if (el) el.style.display = on ? "block" : "none"; }

  document.querySelectorAll(".static-form form").forEach(function (form) {
    var wrap = form.closest(".static-form");
    var done = wrap.querySelector(".w-form-done");
    var fail = wrap.querySelector(".w-form-fail");
    var btn = form.querySelector('[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      if (data.get("_honey")) return; // spam
      data.append("_subject", "Website: " + (form.getAttribute("data-name") || "formulier"));
      data.append("_template", "table");
      var original = btn && btn.value;
      if (btn) { btn.disabled = true; btn.value = btn.getAttribute("data-wait") || "Even geduld..."; }
      show(fail, false);

      fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data })
        .then(function (r) { return r.json().then(function (j) { return r.ok && String(j.success) !== "false"; }); })
        .then(function (ok) {
          if (!ok) throw new Error("send failed");
          form.style.display = "none";
          show(done, true);
        })
        .catch(function () { show(fail, true); })
        .then(function () { if (btn) { btn.disabled = false; btn.value = original; } });
    });
  });
})();
