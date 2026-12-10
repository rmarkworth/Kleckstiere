/* E-Mail-Adresse nicht im Klartext im HTML (Spam-Schutz); keine externen Dienste, keine Cookies. */
document.querySelectorAll("a.mail").forEach(function (a) {
  var u = a.getAttribute("data-u"), d = a.getAttribute("data-d");
  if (!u || !d) return;
  var m = u + "@" + d;
  a.href = "mailto:" + m;
  a.textContent = m;
});
