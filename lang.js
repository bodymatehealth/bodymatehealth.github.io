(function () {
  var root = document.documentElement;
  function apply(lang) {
    if (lang === "zh") { root.setAttribute("data-lang", "zh"); root.lang = "zh-CN"; }
    else { root.removeAttribute("data-lang"); root.lang = "en"; }
  }
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  apply(saved || ((navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en"));
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-switch-lang]");
    if (!btn) return;
    var next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
    apply(next);
    try { localStorage.setItem("lang", next); } catch (e) {}
  });
})();
