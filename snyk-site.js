// Site behaviour that docs.json can't configure. Mintlify loads every .js file in
// the content folder on every page, including its 404 page. Three things, all
// matching docs.snyk.io on GitBook:
//
// 1. The footer copyright line (docs.json has no footer text field).
// 2. External links open in the same tab, as on GitBook. Mintlify opens them in a
//    new tab. Only plain left clicks are changed: Cmd/Ctrl/Shift/middle clicks still
//    open a new tab, and the page menu's "Open in ..." AI links keep their new tab.
// 3. Old "/index" URLs of live pages (for example /x/y/index) reach the page. GitBook
//    redirected them to /x/y; Mintlify returns 404, and a redirect rule can't help,
//    because Mintlify drops a trailing /index before matching rules, so the rule
//    would loop. On Mintlify's 404 page only, this sends the reader to the same URL
//    without /index. If that URL is also missing, the 404 page shows there, and
//    nothing loops: the new URL no longer ends in /index.
//
// No data is read or sent anywhere. Keep this file small; it runs on every page.
(function () {
  var COPYRIGHT =
    "© " + new Date().getFullYear() +
    " Snyk Limited | All product and company names and logos are trademarks of their respective owners.";

  function addCopyright() {
    var footer = document.querySelector('[data-layout-item="footer"]');
    if (!footer || footer.querySelector(".snyk-footer-copyright")) return;
    var inner = footer.firstElementChild || footer;
    var p = document.createElement("p");
    p.className = "snyk-footer-copyright";
    p.textContent = COPYRIGHT;
    inner.appendChild(p);
  }

  // Areas where GitBook opened external links in the same tab.
  var SAME_TAB_AREAS = '[data-layout-item="topbar"], [data-layout-item="footer"], [data-layout-item="content"]';

  document.addEventListener(
    "click",
    function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var link = event.target && event.target.closest ? event.target.closest('a[target="_blank"][href]') : null;
      if (!link || !link.closest(SAME_TAB_AREAS)) return;
      if (link.closest('[role="menu"], [data-layout-item="page-header"]')) return;
      var url;
      try { url = new URL(link.href, window.location.href); } catch (e) { return; }
      if (url.protocol !== "https:" && url.protocol !== "http:") return;
      if (url.host === window.location.host) return;
      event.preventDefault();
      window.location.assign(url.href);
    },
    true
  );

  function isNotFoundPage() {
    var badge = document.getElementById("error-badge");
    return !!badge && badge.textContent.trim() === "404";
  }

  function redirectIndexUrl() {
    if (!isNotFoundPage()) return false;
    var match = window.location.pathname.match(/^(.*)\/index\/?$/);
    if (!match) return false;
    window.location.replace((match[1] || "/") + window.location.search + window.location.hash);
    return true;
  }

  function onPage() {
    addCopyright();
    return redirectIndexUrl();
  }

  onPage();
  window.addEventListener("mintlify:navigate", onPage);
  // The footer and the 404 page can render after this script runs; try again briefly.
  var tries = 0;
  var timer = setInterval(function () {
    var redirected = onPage();
    if (redirected || ++tries >= 20 || (document.querySelector(".snyk-footer-copyright") && document.readyState === "complete")) clearInterval(timer);
  }, 250);
})();
