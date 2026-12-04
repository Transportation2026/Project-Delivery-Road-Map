(function () {
  var box = document.querySelector(".filter"), input = document.getElementById("filter");
  var cards = document.querySelectorAll("#cards > article"), count = document.getElementById("filter-count");
  if (!box) return;
  box.hidden = false;
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase(), n = 0;
    cards.forEach(function (c) { c.hidden = c.getAttribute("data-text").indexOf(q) === -1; if (!c.hidden) n++; });
    count.textContent = q ? n + " matching reports" : "";
  });
})();
