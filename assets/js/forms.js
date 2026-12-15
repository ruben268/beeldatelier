/*
 * Formulieren (contact + offerte) zonder Webflow.
 * Verstuurt via Web3Forms (https://web3forms.com) naar het e-mailadres
 * dat aan de access key gekoppeld is.
 */
(function () {
  var FORM_ENDPOINT = "https://api.web3forms.com/submit";
  var ACCESS_KEY = "629faa84-70b7-4a3f-b251-d33e7eece25b";

  function show(el, on) { if (el) el.style.display = on ? "block" : "none"; }

  document.querySelectorAll(".static-form form").forEach(function (form) {
    var wrap = form.closest(".static-form");
    var done = wrap.querySelector(".w-form-done");
    var fail = wrap.querySelector(".w-form-fail");
    var btn = form.querySelector('[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      if (data.get("botcheck")) return; // spam
      data.append("access_key", ACCESS_KEY);
      data.append("subject", "Website beeldatelier.be: " + (form.getAttribute("data-name") || "formulier"));
      data.append("from_name", "Website Beeldatelier");
      var original = btn && btn.value;
      if (btn) { btn.disabled = true; btn.value = btn.getAttribute("data-wait") || "Even geduld..."; }
      show(fail, false);

      fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.success) throw new Error(j.message || "send failed");
          form.style.display = "none";
          show(done, true);
        })
        .catch(function () { show(fail, true); })
        .then(function () { if (btn) { btn.disabled = false; btn.value = original; } });
    });
  });
})();
