"use strict";

// This presentation page makes no API requests and stores no language preference.
document.documentElement.classList.add("js");
const translated = Array.from(document.querySelectorAll("[data-en]"));
for (const element of translated) element.dataset.uk = element.textContent;
const languageButtons = Array.from(document.querySelectorAll("[data-language]"));

function setLanguage(language, updateAddress) {
  const selected = language === "en" ? "en" : "uk";
  document.documentElement.lang = selected;
  for (const element of translated) element.textContent = element.dataset[selected];
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === selected));
  }
  for (const link of document.querySelectorAll('a[href*=".html"]')) {
    const target = new URL(link.getAttribute("href"), window.location.href);
    if (target.origin !== window.location.origin) continue;
    target.searchParams.set("lang", selected);
    link.href = target.href;
  }
  if (updateAddress) {
    try {
      const current = new URL(window.location.href);
      current.searchParams.set("lang", selected);
      window.history.replaceState(null, "", current);
    } catch { /* Local file previews may restrict History API writes. */ }
  }
  if (document.body.dataset.page === "privacy") {
    document.title = (selected === "en" ? "Privacy" : "Конфіденційність") + " · FACEIT Stats by BBKM";
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.language, true));
}
setLanguage(new URLSearchParams(window.location.search).get("lang"), false);
