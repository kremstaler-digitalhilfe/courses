/**
 * Shared DE + EN flag for Web-PM Projekt-Woche solutions.
 * true  = show solution links + pages (current default)
 * false = hide links on the index, show the notice, gate the pages
 */
window.showSolution = true;

(function () {
  function isEn() {
    return (document.documentElement.lang || "de").toLowerCase() === "en";
  }

  function copy() {
    if (isEn()) {
      return {
        title: "Solutions",
        body: "The solutions are not available yet. They will be released after the course.",
      };
    }
    return {
      title: "Lösungen",
      body: "Die Lösungen sind noch nicht verfügbar. Sie werden nach dem Kurs freigegeben.",
    };
  }

  if (!window.showSolution) {
    document.documentElement.classList.add("no-solution");
  }

  function gateIndex() {
    if (window.showSolution) return;

    document.querySelectorAll("[data-solution]").forEach(function (el) {
      el.remove();
    });

    var note = document.querySelector("[data-solution-note]");
    if (note) return;

    var list = document.querySelector("ul.list");
    if (!list) return;
    var t = copy();
    var box = document.createElement("div");
    box.className = "note";
    box.setAttribute("data-solution-note", "");
    box.innerHTML = "<p style=\"margin:0\"><strong>" + t.title + ":</strong> " + t.body + "</p>";
    list.insertAdjacentElement("afterend", box);
  }

  function gateSolutionPage() {
    if (window.showSolution) return;
    if (!document.body || !document.body.hasAttribute("data-solution-page")) return;

    var t = copy();
    document.querySelectorAll("main, section.sheet").forEach(function (el) {
      el.remove();
    });

    var main = document.createElement("main");
    main.id = "main";
    main.className = "sheet";
    main.tabIndex = -1;
    main.innerHTML =
      "<h1>" +
      t.title +
      '</h1><p style="text-align:center;margin-top:1.5rem">' +
      t.body +
      "</p>";

    var skip = document.querySelector("a.skip-link");
    if (skip) skip.insertAdjacentElement("afterend", main);
    else document.body.insertAdjacentElement("afterbegin", main);
  }

  function run() {
    gateIndex();
    gateSolutionPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
