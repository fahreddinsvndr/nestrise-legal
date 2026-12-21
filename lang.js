// Remembers the chosen language and, on the English root pages only, jumps to the
// visitor's language on first visit. Local only: no tracking, no third-party code.
(function () {
  var KEY = "nestrise-legal-lang";
  var CODES = ["en","tr","es","pt","de","fr","ru"];
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function detect() {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    var b = l.toLowerCase().split("-")[0];
    return CODES.indexOf(b) > -1 ? b : "en";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-lang]");
    if (a) set(a.getAttribute("data-lang"));
  });
  if (document.body && document.body.getAttribute("data-root")) {
    var want = get() || detect();
    if (want !== "en" && CODES.indexOf(want) > -1) {
      location.replace("lang/" + want + "/" + document.body.getAttribute("data-kind") + ".html");
    }
  }
})();
