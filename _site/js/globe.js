(function () {
  var canvas = document.getElementById('node-globe');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var nodes = [
    { name: '香港', lat: 22.3, lon: 114.2, color: '#22d3ee' },
    { name: '台湾', lat: 25.0, lon: 121.5, color: '#fbbf24' },
    { name: '日本', lat: 35.7, lon: 139.7, color: '#f472b6' },
    { name: '韩国', lat: 37.5, lon: 127.0, color: '#a78bfa' },
    { name: '新加坡', lat: 1.35, lon: 103.8, color: '#34d399' },
    { name: '美国', lat: 37.7, lon: -122.4, color: '#60a5fa' },
    { name: '英国', lat: 51.5, lon: -0.1, color: '#fb7185' },
    { name: '德国', lat: 50.1, lon: 8.7, color: '#2dd4bf' }
  ];

  // Generate subtle sphere surface dots for continents/grid feel
  var gridDots = [];
  for (var lat = -75; lat <= 75; lat += 15) {
    var stepLon = lat === 0 ? 15 : Math.max(15, Math.round(15 / Math.cos((lat * Math.PI) / 180)));
    for (var lon = -180; lon < 180; lon += stepLon) {
      gridDots.push({ lat: lat, lon: lon });
    }
  }

  var rot = 0.8;
  var tilt = 0.28;
  var pulse = 0;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function project(latDeg, lonDeg, rotation, radius, cx, cy) {
    var lat = (latDeg * Math.PI) / 180;
    var lon = (lonDeg * Math.PI) / 180 + rotation;

    var x = Math.cos(lat) * Math.sin(lon);
    var y = Math.sin(lat);
    var z = Math.cos(lat) * Math.cos(lon);

    // Tilt around X axis
    var y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
    var z2 = y * Math.sin(tilt) + z * Math.cos(tilt);

    return {
      x: cx + x * radius,
      y: cy - y2 * radius,
      z: z2
    };
  }

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 380;
    var h = canvas.clientHeight || 250;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    var cx = w / 2;
    var cy = h / 2;
    var radius = Math.min(w, h) * 0.41;

    // Outer aurora glow
    var glow = ctx.createRadialGradient(cx, cy, radius * 0.55, cx, cy, radius * 1.32);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
    glow.addColorStop(0.55, 'rgba(139, 92, 246, 0.12)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
    ctx.fill();

    // Globe sphere body
    var sphereGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
    sphereGrad.addColorStop(0, 'rgba(30, 41, 59, 0.92)');
    sphereGrad.addColorStop(1, 'rgba(9, 13, 24, 0.96)');
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(103, 232, 249, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Draw surface grid dots
    for (var i = 0; i < gridDots.length; i++) {
      var p = project(gridDots[i].lat, gridDots[i].lon, rot, radius, cx, cy);
      if (p.z > -0.1) {
        var alpha = p.z > 0 ? 0.15 + p.z * 0.35 : 0.08;
        ctx.fillStyle = 'rgba(148, 163, 184, ' + alpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 1.35 : 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Project country nodes
    var projected = [];
    for (var j = 0; j < nodes.length; j++) {
      var n = nodes[j];
      var pt = project(n.lat, n.lon, rot, radius, cx, cy);
      projected.push({ node: n, x: pt.x, y: pt.y, z: pt.z });
    }

    // Draw glowing arcs between adjacent front-facing nodes
    for (var a = 0; a < projected.length; a++) {
      var p1 = projected[a];
      var p2 = projected[(a + 1) % projected.length];
      if (p1.z > 0.05 && p2.z > 0.05) {
        var midX = (p1.x + p2.x) / 2;
        var midY = (p1.y + p2.y) / 2 - 18;
        var lineGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        lineGrad.addColorStop(0, p1.node.color);
        lineGrad.addColorStop(1, p2.node.color);
        ctx.strokeStyle = lineGrad;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    // Draw country node dots & labels
    projected.sort(function (u, v) { return u.z - v.z; });
    for (var k = 0; k < projected.length; k++) {
      var item = projected[k];
      if (item.z < -0.15) continue;
      var front = item.z > 0;
      ctx.globalAlpha = front ? 1 : 0.25;

      if (front) {
        var ringR = 5 + ((pulse + k * 0.7) % 1) * 7;
        ctx.strokeStyle = item.node.color;
        ctx.globalAlpha = Math.max(0, 0.7 - (ringR - 5) / 10);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(item.x, item.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = item.node.color;
      ctx.beginPath();
      ctx.arc(item.x, item.y, front ? 3.8 : 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (front) {
        ctx.font = '600 11px system-ui, -apple-system, sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(item.node.name, item.x + 7, item.y + 4);
      }
    }

    ctx.restore();
    if (!reducedMotion) {
      rot += 0.0045;
      pulse += 0.014;
      window.requestAnimationFrame(draw);
    }
  }

  draw();
})();
