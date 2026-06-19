function applyTheme(isDark) {
document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
localStorage.setItem('us-v2-theme', isDark ? 'dark' : 'light');
}

(function() {
var saved = localStorage.getItem('us-v2-theme') || 'dark';
var isDark = saved === 'dark';
document.documentElement.setAttribute('data-theme', saved);
var chk = document.getElementById('themeCheck');
if (chk) chk.checked = isDark;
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
  
  var secs = document.querySelectorAll('section[id]');
  var cur = '';
  secs.forEach(function(s) { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
}, { passive: true });


var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(function(el) { observer.observe(el); });


document.querySelectorAll('.add-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var t = this;
    t.textContent = '✓';
    t.style.background = '#22c55e';
    setTimeout(function() { t.textContent = '+'; t.style.background = ''; }, 1200);
  });
});


document.getElementById('subBtn').addEventListener('click', function() {
  var input = document.getElementById('subEmail');
  var msg   = document.getElementById('subMsg');
  if (!input.value || !input.value.includes('@')) {
    input.style.borderColor = '#ef4444';
    input.placeholder = 'Enter a valid email';
    setTimeout(function() { input.style.borderColor = ''; input.placeholder = 'your@email.com'; }, 2000);
    return;
  }
  input.value = '';
  document.getElementById('subscribeRow').style.display = 'none';
  msg.style.display = 'block';
});


var card = document.querySelector('.hero-card-3d');
document.addEventListener('mousemove', function(e) {
  if (!card) return;
  var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  var rx = ((e.clientY - cy) / cy) * 5;
  var ry = ((e.clientX - cx) / cx) * -7;
  card.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
});
