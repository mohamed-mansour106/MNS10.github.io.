/* Auto-hide scrollbars: show the slim scrollbar only while an area is scrolling, then hide it again. */
(function () {
  "use strict";
  var timers = new WeakMap();
  document.addEventListener("scroll", function (e) {
    var el = e.target;
    if (el === document) el = document.documentElement;
    if (!el || !el.classList) return;
    el.classList.add("sb-on");
    clearTimeout(timers.get(el));
    timers.set(el, setTimeout(function () { el.classList.remove("sb-on"); }, 900));
  }, true);
})();
