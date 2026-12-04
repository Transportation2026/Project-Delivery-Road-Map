(function () {
  var box = document.querySelector(".filter"), input = document.getElementById("q");
  var items = document.querySelectorAll("#terms > div"), count = document.getElementById("count");
  if (!box) return;
  box.hidden = false;
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase(), n = 0;
    items.forEach(function (el) { el.hidden = el.textContent.toLowerCase().indexOf(q) === -1; if (!el.hidden) n++; });
    count.textContent = q ? n + " matching terms" : "";
  });
})();
