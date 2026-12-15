(function () {
  var nav = document.querySelector(".directory");
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var KEY = "rbd-dir";
  var sections = { "#order": 1, "#argument": 1, "#chapters": 1 };

  function clean(path) {
    path = path.replace(/index\.html$/, "");
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    return path || "/";
  }

  function mark(link) {
    links.forEach(function (a) {
      if (link && a === link) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function byHash(hash) {
    for (var i = 0; i < links.length; i++) {
      if (new URL(links[i].href).hash === hash) return links[i];
    }
    return null;
  }

  function byPath(path) {
    for (var i = 0; i < links.length; i++) {
      var u = new URL(links[i].href);
      if (u.hash) continue;
      if (clean(u.pathname) === path) return links[i];
    }
    return null;
  }

  function remember(value) {
    try { sessionStorage.setItem(KEY, value); } catch (e) {}
  }

  function saved() {
    try { return sessionStorage.getItem(KEY) || ""; } catch (e) { return ""; }
  }

  function pick() {
    var path = clean(location.pathname);
    var hash = location.hash;
    if (path === "/" && sections[hash]) {
      mark(byHash(hash));
      remember(hash);
      return;
    }
    if (path !== "/") {
      mark(byPath(path));
      remember(path);
      return;
    }
    mark(saved() === "home" ? byPath("/") : null);
  }

  links.forEach(function (a) {
    a.addEventListener("click", function () {
      var u = new URL(a.href);
      if (clean(u.pathname) === "/" && !u.hash) remember("home");
      mark(a);
    });
  });

  window.addEventListener("hashchange", pick);
  pick();
})();
