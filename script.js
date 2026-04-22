// JS minimal (sans data.js)
const $ = (s, el=document)=>el.querySelector(s);
const $$ = (s, el=document)=>[...el.querySelectorAll(s)];

// Lien actif
(function setActive(){
  const here = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href===here) a.classList.add('active');
  });
})();

// Mobile Menu Toggle
(function setupMobileMenu() {
  const toggle = $('#menu-toggle');
  const nav = $('.nav-links');
  
  if (toggle && nav) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle.classList.toggle('active');
      nav.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('active') && !nav.contains(e.target) && e.target !== toggle) {
        nav.classList.remove('active');
        toggle.classList.remove('active');
      }
    });

    // Close menu when clicking a link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        toggle.classList.remove('active');
      });
    });
  }
})();

// Année
$('#year') && ($('#year').textContent = new Date().getFullYear());

