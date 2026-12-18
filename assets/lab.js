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
