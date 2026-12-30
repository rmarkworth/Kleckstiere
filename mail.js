/* E-Mail-Adresse nicht im Klartext im HTML (Spam-Schutz); keine externen Dienste, keine Cookies. */
document.querySelectorAll("a.mail").forEach(function (a) {
  var h = a.getAttribute("data-m"), m = "";
  if (h) {
    for (var i = 0; i < h.length; i += 2) {
      m += String.fromCharCode(parseInt(h.slice(i, i + 2), 16) ^ 0x5a);
    }
  } else {
    var u = a.getAttribute("data-u"), d = a.getAttribute("data-d");
    if (u && d) m = u + String.fromCharCode(64) + d;
  }
  if (!m) return;
  a.href = "mailto:" + m;
  a.textContent = m;
});
