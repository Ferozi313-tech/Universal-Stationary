
function applyTheme(isDark) {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  localStorage.setItem('us-v2-theme', isDark ? 'dark' : 'light');
}
(function() {
  var saved = localStorage.getItem('us-v2-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  var chk = document.getElementById('themeCheck');
  if (chk) chk.checked = (saved === 'dark');
})();


var drawerOpen = false;
function toggleDrawer() {
  drawerOpen = !drawerOpen;
  document.getElementById('siteDrawer').classList.toggle('open', drawerOpen);
  document.getElementById('drawerOverlay').classList.toggle('open', drawerOpen);
  document.getElementById('menuTrigger').classList.toggle('open', drawerOpen);
  document.body.style.overflow = drawerOpen ? 'hidden' : '';
}


window.addEventListener('scroll', function() {
  document.getElementById('toTop').classList.toggle('show', window.scrollY > 450);
}, { passive: true });


var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(function(el) { observer.observe(el); });


var shell = document.getElementById('formShell');
document.addEventListener('mousemove', function(e) {
  if (!shell) return;
  var r = shell.getBoundingClientRect();
  var cx = r.left + r.width / 2;
  var cy = r.top  + r.height / 2;
  var dx = (e.clientX - cx) / (window.innerWidth  / 2);
  var dy = (e.clientY - cy) / (window.innerHeight / 2);
  shell.style.setProperty('--rx', (dy * 4) + 'deg');
  shell.style.setProperty('--ry', (dx * -5) + 'deg');
});


var qtyInput = document.getElementById('qtyVal');
if (qtyInput) {
  document.getElementById('qtyMinus').addEventListener('click', function() {
    var v = parseInt(qtyInput.value) || 1;
    if (v > 1) { qtyInput.value = v - 1; updateSummary(); }
  });
  document.getElementById('qtyPlus').addEventListener('click', function() {
    var v = parseInt(qtyInput.value) || 1;
    if (v < 999) { qtyInput.value = v + 1; updateSummary(); }
  });
}


function toggleFaq(triggerEl) {
  var item = triggerEl.closest('.faq-item');
  var isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(function(i) { i.classList.remove('open'); });
  if (!isOpen) item.classList.add('open');
}


(function() {
  var canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  var ctx    = canvas.getContext('2d');
  var dots   = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function makeDot() {
    return {
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      a:  Math.random() * 0.5 + 0.15
    };
  }

  resize();
  for (var i = 0; i < 55; i++) dots.push(makeDot());
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#f5c842';

    dots.forEach(function(d) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0) d.x = canvas.width;
      if (d.x > canvas.width)  d.x = 0;
      if (d.y < 0) d.y = canvas.height;
      if (d.y > canvas.height) d.y = 0;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.globalAlpha = d.a;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    for (var a = 0; a < dots.length; a++) {
      for (var b = a + 1; b < dots.length; b++) {
        var dist = Math.hypot(dots[a].x - dots[b].x, dots[a].y - dots[b].y);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(dots[a].x, dots[a].y);
          ctx.lineTo(dots[b].x, dots[b].y);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - dist / 110) * 0.12;
          ctx.lineWidth   = 0.7;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();


(function() {
  var formBody = document.getElementById('formBody');
  var btn = document.getElementById('submitBtn');
  var btnSpinner = document.getElementById('btnSpinner');
  var formShell = document.getElementById('formShell');


  var overlay = document.getElementById('submitOverlay');
  var popupSending = document.getElementById('popupSending');
  var popupSuccess = document.getElementById('popupSuccess');
  var popupError = document.getElementById('popupError');

  function showOverlay(state) {
    if (!overlay) return;
    if (popupSending) popupSending.style.display = 'none';
    if (popupSuccess) popupSuccess.classList.remove('show');
    if (popupError) popupError.classList.remove('show');

    if (state === 'sending') {
      if (popupSending) popupSending.style.display = 'flex';
    } else if (state === 'success') {
      if (popupSuccess) popupSuccess.classList.add('show');
    } else if (state === 'error') {
      if (popupError) popupError.classList.add('show');
    }
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function hideOverlay() {
    if (!overlay) return;
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }


  document.querySelectorAll('.popup-close-btn').forEach(function(btn) {
    btn.addEventListener('click', hideOverlay);
  });


  if (overlay) {
    var backdrop = overlay.querySelector('.submit-overlay-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function() {
        if (!popupSending || popupSending.style.display !== 'flex') {
          hideOverlay();
        }
      });
    }
  }

  function resetButtonState() {
    if (btn) btn.disabled = false;
    if (btn && btn.querySelector('.btn-arrow')) btn.querySelector('.btn-arrow').style.display = '';
    if (btnSpinner) btnSpinner.style.display = 'none';
  }

  if (formBody) {
    formBody.addEventListener('submit', function(event) {
      event.preventDefault();

      var nameEl = document.getElementById('userName');
      var phoneEl = document.getElementById('fPhone');
      var hasError = false;

      if (!nameEl.value.trim()) {
        nameEl.style.borderColor = '#ef4444';
        nameEl.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
        setTimeout(function() { nameEl.style.borderColor = ''; nameEl.style.boxShadow = ''; }, 2200);
        if (!hasError) { nameEl.focus(); hasError = true; }
      }

      if (!phoneEl.value.trim()) {
        phoneEl.style.borderColor = '#ef4444';
        phoneEl.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
        setTimeout(function() { phoneEl.style.borderColor = ''; phoneEl.style.boxShadow = ''; }, 2200);
        if (!hasError) { phoneEl.focus(); hasError = true; }
      }

      if (hasError) return;


      btn.disabled = true;
      if (btn.querySelector('.btn-arrow')) btn.querySelector('.btn-arrow').style.display = 'none';
      if (btnSpinner) btnSpinner.style.display = 'inline-block';
      showOverlay('sending');

      var data = new FormData(formBody);

      fetch(formBody.action, {
        method: formBody.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      }).then(function(response) {
        if (response.ok) {
          showOverlay('success');
          if (formShell) formShell.style.animationPlayState = 'paused';
          formBody.reset();
        } else {
          response.json().then(function(data) {
            showOverlay('error');
          }).catch(function() {
            showOverlay('error');
          });
        }
        resetButtonState();
      }).catch(function(error) {
        showOverlay('error');
        resetButtonState();
      });
    });
  }

  window.resetForm = function() {
    hideOverlay();
    if (formShell) formShell.style.animationPlayState = 'running';
  };
})();
