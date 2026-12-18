/* 日本語と英語の切り替え（トップ、運営者情報などの共通部分） */
(function () {
  var KEY = "labfond-lang", lang = "ja";
  try { if (localStorage.getItem(KEY) === "en") lang = "en"; } catch (e) {}
  var btn = document.getElementById("lang-toggle");
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (el) { el.hidden = el.getAttribute("data-lang") !== lang; });
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.hasAttribute("data-ja")) el.setAttribute("data-ja", el.innerHTML);
      el.innerHTML = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-ja");
    });
    if (btn) btn.textContent = lang === "en" ? "日本語" : "EN";
  }
  if (btn) btn.addEventListener("click", function () {
    lang = lang === "en" ? "ja" : "en";
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
  });
  if (lang === "en") apply();
})();

/* 明るさの切り替え。最初の値は <head> の短いスクリプトが決める（選んだ値 → なければ端末の設定） */
(function () {
  var KEY = "labfond-theme", root = document.documentElement;
  var btns = document.querySelectorAll(".theme button"), meta = document.querySelector('meta[name="theme-color"]');
  function show(t) {
    root.setAttribute("data-theme", t);
    btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set") === t)); });
    if (meta) meta.content = t === "dark" ? "#1a1f26" : "#eef1f4";
  }
  function saved() { try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; } }
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-set");
      try { localStorage.setItem(KEY, t); } catch (e) {}
      show(t);
    });
  });
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", function (e) { if (!saved()) show(e.matches ? "dark" : "light"); });
  }
  window.addEventListener("storage", function (e) { if (e.key === KEY && saved()) show(saved()); });
  show(root.getAttribute("data-theme") || "light");
})();
