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
    document.getElementById('toTop').classList.toggle('show', window.scrollY > 400);
    
        var secs = document.querySelectorAll('section[id]');
    var cur = '';
    secs.forEach(function(s) { if (window.scrollY >= s.offsetTop - 150) cur = s.getAttribute('id'); });
    
    document.querySelectorAll('.nav-links a').forEach(function(a) {
          if(a.getAttribute('href') && a.getAttribute('href').includes(cur)) {
         a.classList.add('active');
      } else {
         a.classList.remove('active');
      }
    });
  }, { passive: true });

    var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { 
      if (e.isIntersecting) { 
        e.target.classList.add('in'); 
        observer.unobserve(e.target); 
      } 
    });
  }, { threshold: 0.15 });
  
  document.querySelectorAll('.fade-up').forEach(function(el) { observer.observe(el); });

  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href').substring(1);
      var targetSection = document.getElementById(targetId);
      if(targetSection){
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });