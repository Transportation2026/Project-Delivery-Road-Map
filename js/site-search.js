(function () {
  var box = document.querySelector(".filter"), input = document.getElementById("s");
  var list = document.getElementById("results"), count = document.getElementById("s-count");
  if (!box) return;
  box.hidden = false;
  function run() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.textContent = "";
    if (!words.length) { count.textContent = ""; return; }
    var hits = window.SEARCH.map(function (p) {
      var head = (p.t + " " + p.d).toLowerCase(), score = 0;
      for (var i = 0; i < words.length; i++) {
        if (head.indexOf(words[i]) > -1) score += 5;
        else if (p.x.indexOf(words[i]) > -1) score += 1;
        else return null;
      }
      return { p: p, s: score };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; });
    count.textContent = hits.length + " matching pages" + (hits.length > 30 ? ", showing 30" : "");
    hits.slice(0, 30).forEach(function (h) {
      var li = document.createElement("li"), a = document.createElement("a"), d = document.createElement("p");
      a.href = "../" + h.p.u; a.textContent = h.p.t; d.textContent = h.p.d;
      li.appendChild(a); li.appendChild(d); list.appendChild(li);
    });
  }
  input.addEventListener("input", run);
  var q = new URLSearchParams(location.search).get("q");
  if (q) { input.value = q; run(); }
})();
