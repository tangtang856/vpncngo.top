(function () {
  var btn = document.querySelector('.mobile-menu-toggle');
  var rail = document.getElementById('side-rail');
  if (btn && rail) {
    btn.addEventListener('click', function () {
      var open = rail.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  var contactPopover = document.querySelector('.contact-popover');
  if (contactPopover) {
    document.addEventListener('click', function (e) {
      if (contactPopover.hasAttribute('open') && !contactPopover.contains(e.target)) {
        contactPopover.removeAttribute('open');
      }
    });
  }

  // Dynamic night sky + shooting star meteors background
  var canvas = document.createElement('canvas');
  canvas.className = 'meteor-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, document.body.firstChild);

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var width = 0;
  var height = 0;
  var stars = [];
  var meteors = [];
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    var starCount = Math.min(110, Math.floor((width * height) / 14000));
    stars = [];
    for (var i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        alpha: Math.random() * 0.65 + 0.2,
        delta: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
      });
    }
  }

  var meteorColors = [
    '34, 211, 238',
    '167, 139, 250',
    '244, 114, 182',
    '251, 191, 36',
    '52, 211, 153',
    '96, 165, 250'
  ];

  function spawnMeteor() {
    var startX = Math.random() * (width * 1.2);
    var startY = -20 - Math.random() * (height * 0.25);
    var speed = Math.random() * 7 + 8;
    var angle = (Math.PI / 4) + (Math.random() * 0.14 - 0.07);
    meteors.push({
      x: startX,
      y: startY,
      vx: -Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: Math.random() * 110 + 90,
      alpha: Math.random() * 0.45 + 0.55,
      color: meteorColors[Math.floor(Math.random() * meteorColors.length)]
    });
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      ctx.fillStyle = 'rgba(226, 232, 240, ' + s.alpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.alpha += s.delta;
      if (s.alpha > 0.85 || s.alpha < 0.15) s.delta *= -1;
      ctx.fillStyle = 'rgba(226, 232, 240, ' + s.alpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (meteors.length < 6 && Math.random() < 0.045) {
      spawnMeteor();
    }

    for (var j = meteors.length - 1; j >= 0; j--) {
      var m = meteors[j];
      var tailX = m.x - (m.vx / Math.hypot(m.vx, m.vy)) * m.len;
      var tailY = m.y - (m.vy / Math.hypot(m.vx, m.vy)) * m.len;

      var grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, 'rgba(' + m.color + ', ' + m.alpha + ')');
      grad.addColorStop(1, 'rgba(' + m.color + ', 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.fillStyle = 'rgba(' + m.color + ', ' + m.alpha + ')';
      ctx.beginPath();
      ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      m.x += m.vx;
      m.y += m.vy;

      if (m.x < -m.len || m.y > height + m.len) {
        meteors.splice(j, 1);
      }
    }

    window.requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  if (reducedMotion) {
    drawStatic();
  } else {
    spawnMeteor();
    spawnMeteor();
    window.requestAnimationFrame(frame);
  }
})();
