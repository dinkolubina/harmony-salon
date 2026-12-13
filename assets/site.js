(function () {
  var SALON_EMAIL = "harmonybysuzy@gmail.com";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Zatvori" : "Izbornik";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  var form = document.getElementById("contact-form");
  var success = document.getElementById("form-success");
  if (!form || !success) return;

  function input(name) {
    return form.elements[name];
  }

  function setError(name, message) {
    var control = input(name);
    var error = document.getElementById(name + "-error");
    if (!control || !error) return;
    if (message) {
      control.setAttribute("aria-invalid", "true");
      error.textContent = message;
    } else {
      control.removeAttribute("aria-invalid");
      error.textContent = "";
    }
  }

  function emailLooksComplete(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = input("name").value.trim();
    var email = input("email").value.trim();
    var phone = input("phone").value.trim();
    var about = input("about").value;
    var message = input("message").value.trim();
    var valid = true;

    setError("name", name ? "" : "Upišite svoje ime.");
    if (!name) valid = false;

    if (!email) {
      setError("email", "Upišite e-mail adresu.");
      valid = false;
    } else if (!emailLooksComplete(email)) {
      setError("email", "E-mail adresa izgleda nepotpuno.");
      valid = false;
    } else {
      setError("email", "");
    }

    setError("message", message ? "" : "Napišite kratku poruku.");
    if (!message) valid = false;

    if (!valid) {
      var firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var noteText = [
      "Ime: " + name,
      "E-mail: " + email,
      "Telefon: " + (phone || "(nije naveden)"),
      "Tema: " + about,
      "",
      message
    ].join("\n");

    document.getElementById("success-name").textContent = name;
    document.getElementById("success-body").textContent = noteText;
    document.getElementById("mailto-link").href =
      "mailto:" +
      SALON_EMAIL +
      "?subject=" +
      encodeURIComponent("Poruka za Harmony by Suzy") +
      "&body=" +
      encodeURIComponent(noteText);

    form.hidden = true;
    success.hidden = false;
    document.getElementById("success-title").focus();
  });

  document.getElementById("edit-note").addEventListener("click", function () {
    success.hidden = true;
    form.hidden = false;
    input("name").focus();
  });
})();
