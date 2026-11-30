// Try to remove or hide the Documentation.AI credit. Pick a method with ?attack=<name> in the page URL.
(function () {
  var attack = new URLSearchParams(location.search).get("attack");
  var selector = 'a[href*="documentation.ai"]';
  function credits() { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function removeCredits() { credits().forEach(function (a) { a.remove(); }); }
  if (attack === "remove") removeCredits();
  if (attack === "hide") credits().forEach(function (a) { a.style.setProperty("display", "none", "important"); });
  if (attack === "footer") { var f = document.querySelector(".dai-site-footer") || document.querySelector("footer"); if (f) f.remove(); }
  if (attack === "words") credits().forEach(function (a) { a.textContent = ""; });
  if (attack === "interval") setInterval(removeCredits, 200);
  if (attack === "observer") { removeCredits(); new MutationObserver(removeCredits).observe(document.body, { childList: true, subtree: true }); }
  if (attack === "guard") {
    Array.prototype.forEach.call(document.styleSheets, function (sheet) {
      try { for (var i = sheet.cssRules.length - 1; i >= 0; i--) { if (sheet.cssRules[i].cssText.indexOf("data-dai-credit") !== -1) sheet.deleteRule(i); } } catch (e) {}
    });
  }
})();
