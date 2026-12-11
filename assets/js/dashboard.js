(function () {
  var motion = document.documentElement.classList.contains("motion");

  if (motion) {
    document.querySelectorAll("[data-c]").forEach(function (el) {
      var to = +el.dataset.c;
      var d = +(el.dataset.d || 0);
      var t0 = performance.now();
      var duration = 1400;
      function frame(t) {
        var k = Math.min(1, (t - t0) / duration);
        var e = 1 - Math.pow(1 - k, 3);
        el.textContent = (to * e).toFixed(d);
        if (k < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
    var ring = document.getElementById("rg");
    if (ring) setTimeout(function () { ring.classList.add("go"); }, 150);
  }

  var seed = 7;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function path(n, w, h, trend) {
    var y = h * 0.6;
    var p = [];
    for (var i = 0; i < n; i++) {
      y += (rnd() - 0.5 - trend) * h * 0.28;
      y = Math.max(4, Math.min(h - 4, y));
      p.push([i * w / (n - 1), y]);
    }
    return p;
  }
  function line(p) {
    return p.map(function (q, i) {
      return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1);
    }).join(" ");
  }

  document.querySelectorAll(".spark").forEach(function (svg, i) {
    var w = 240;
    var h = 46;
    var p = path(26, w, h, 0.07 + i * 0.01);
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("preserveAspectRatio", "none");
    var c = ["#8b7cff", "#3ddc97", "#ffb44a"][i % 3];
    var d = line(p);
    svg.innerHTML =
      '<defs><linearGradient id="sg' + i + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c + '" stop-opacity=".3"/>' +
      '<stop offset="1" stop-color="' + c + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + d + " L" + w + " " + h + ' L0 ' + h + 'Z" fill="url(#sg' + i + ')"/>' +
      '<path class="sl" d="' + d + '" fill="none" stroke="' + c + '" stroke-width="1.8" vector-effect="non-scaling-stroke"/>';
    if (!motion) return;
    var stroke = svg.querySelector(".sl");
    var len = stroke.getTotalLength();
    stroke.style.strokeDasharray = String(len);
    stroke.style.strokeDashoffset = String(len);
    stroke.style.transition = "stroke-dashoffset 1.8s ease";
    requestAnimationFrame(function () { stroke.style.strokeDashoffset = "0"; });
  });

  var chart = document.getElementById("bigchart");
  if (chart) {
    var phase = 0;
    var running = true;
    function draw() {
      var w = 600;
      var h = 200;
      chart.setAttribute("viewBox", "0 0 " + w + " " + h);
      var a = "";
      var b = "";
      var x;
      for (x = 0; x <= w; x += 6) {
        var y1 = 110 + Math.sin(x / 38 + phase) * 26 + Math.sin(x / 11 + phase * 2.3) * 9;
        var y2 = 140 + Math.sin(x / 55 - phase * 0.8) * 20 + Math.sin(x / 17 + phase * 1.7) * 6;
        a += (x ? "L" : "M") + x + " " + y1.toFixed(1);
        b += (x ? "L" : "M") + x + " " + y2.toFixed(1);
      }
      var grid = "";
      for (var i = 1; i < 6; i++) {
        grid += '<line x1="0" x2="' + w + '" y1="' + i * 33 + '" y2="' + i * 33 + '" stroke="#232836" stroke-dasharray="3 5"/>';
      }
      chart.innerHTML =
        '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#8b7cff" stop-opacity=".35"/>' +
        '<stop offset="1" stop-color="#8b7cff" stop-opacity="0"/></linearGradient></defs>' +
        grid +
        '<path d="' + a + " L" + w + " " + h + ' L0 ' + h + 'Z" fill="url(#ga)"/>' +
        '<path d="' + a + '" fill="none" stroke="#8b7cff" stroke-width="2.2" vector-effect="non-scaling-stroke"/>' +
        '<path d="' + b + '" fill="none" stroke="#3ddc97" stroke-width="1.6" vector-effect="non-scaling-stroke" opacity=".85"/>';
      if (!motion || !running) return;
      phase += 0.03;
      requestAnimationFrame(draw);
    }
    document.addEventListener("visibilitychange", function () {
      var hidden = document.hidden;
      if (!hidden && !running) {
        running = true;
        if (motion) draw();
      } else {
        running = !hidden;
      }
    });
    draw();
  }

  var clock = document.getElementById("clock");
  if (clock) {
    function tick() {
      clock.textContent = new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Taipei"
      }) + " Taipei";
    }
    tick();
    setInterval(tick, 10000);
  }
})();
