// Navegación móvil y comportamiento general
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const form = document.getElementById('registerForm');
  const formMessage = document.getElementById('formMessage');
  const header = document.getElementById('site-header');
  const togglePassword = document.getElementById('togglePassword');

  navToggle.addEventListener('click', ()=>{
    siteNav.classList.toggle('open');
  });

  navLinks.forEach(link=>{
    link.addEventListener('click', ()=>{
      siteNav.classList.remove('open');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Sombra del header al hacer scroll
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 10){
      header.style.boxShadow = '0 6px 20px rgba(15,23,42,0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // Validación simple del formulario
  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Solo añadir el listener si el formulario existe en la página
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      formMessage.textContent = '';
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const password = form.password.value;

      if(!name){
        formMessage.style.color = 'crimson';
        formMessage.textContent = 'Por favor ingresa tu nombre.';
        return;
      }
      if(!validateEmail(email)){
        formMessage.style.color = 'crimson';
        formMessage.textContent = 'Por favor ingresa un correo válido.';
        return;
      }
      if(password.length < 6){
        formMessage.style.color = 'crimson';
        formMessage.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        return;
      }

      // Simular envío y mostrar mensaje de éxito
      formMessage.style.color = 'green';
      formMessage.textContent = 'Registro completado. ¡Gracias!';
      form.reset();
    });
  }

  // Toggle mostrar/ocultar contraseña
  if(togglePassword){
    togglePassword.addEventListener('click', ()=>{
      const pwd = document.getElementById('password');
      if(pwd.type === 'password'){
        pwd.type = 'text';
        togglePassword.textContent = 'Ocultar';
      } else {
        pwd.type = 'password';
        togglePassword.textContent = 'Mostrar';
      }
    });
  }

  // Animaciones de aparición al hacer scroll
  const reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const obs = new IntersectionObserver((entries, obsr)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          obsr.unobserve(entry.target);
        }
      });
    },{threshold:0.12});
    reveals.forEach(el=>obs.observe(el));
  } else {
    reveals.forEach(el=>el.classList.add('in-view'));
  }

  // Tilt effect removed per user request (3D interactions reverted)

  // Lightweight hero particles (canvas). Respect prefers-reduced-motion and reduce CPU usage.
  (function initHeroParticles(){
    const canvas = document.getElementById('heroParticles');
    if(!canvas) return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = Math.max(1, window.devicePixelRatio || 1);
    let particles = [];
    let animationId = null;

    function resize(){
      const rect = canvas.getBoundingClientRect();
      w = Math.floor(rect.width * dpr);
      h = Math.floor(rect.height * dpr);
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      initParticles();
    }

    function initParticles(){
      const baseCount = Math.max(36, Math.min(180, Math.floor((w/dpr) / 8)));
      particles = [];
      for(let i=0;i<baseCount;i++){
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: (3 + Math.random()*7) * dpr,
          vx: (Math.random() - 0.5) * 0.6 * dpr,
          vy: - (0.2 + Math.random() * 0.9) * dpr,
          alpha: 0.12 + Math.random() * 0.28
        });
      }
    }

    function step(){
      ctx.clearRect(0,0,w,h);
      for(const p of particles){
        p.x += p.vx;
        p.y += p.vy;
        if(p.y + p.r < -20 || p.x < -50 || p.x > w + 50){
          p.x = Math.random() * w;
          p.y = h + (Math.random() * 40);
          p.r = (3 + Math.random() * 7) * dpr;
          p.vx = (Math.random() - 0.5) * 0.6 * dpr;
          p.vy = - (0.2 + Math.random() * 0.9) * dpr;
          p.alpha = 0.12 + Math.random() * 0.28;
        }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0.06, Math.min(0.95, p.alpha)) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      animationId = requestAnimationFrame(step);
    }

    resize();
    window.addEventListener('resize', () => {
      clearTimeout(resize._t);
      resize._t = setTimeout(resize, 120);
    });

    document.addEventListener('visibilitychange', () => {
      if(document.hidden && animationId) cancelAnimationFrame(animationId);
      if(!document.hidden && !animationId) animationId = requestAnimationFrame(step);
    });

    animationId = requestAnimationFrame(step);
  })();

});