/* Mobile: adds a "Buttons" bar that shows or hides the toolbar button grid (only visible on small screens via CSS). */
(function () {
  "use strict";
  function init() {
    var bar = document.querySelector(".toolbar");
    if (!bar || document.getElementById("fnBarToggle")) return;
    var b = document.createElement("button"); b.type = "button"; b.id = "fnBarToggle";
    function label() { b.textContent = (bar.classList.contains("fn-bar-closed") ? "\u25B8 Show buttons" : "\u25BE Hide buttons"); }
    b.addEventListener("click", function () { bar.classList.toggle("fn-bar-closed"); label(); });
    label();
    bar.parentNode.insertBefore(b, bar);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
