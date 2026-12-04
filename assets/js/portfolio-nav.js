(() => {
  const nav = document.querySelector('.top');
  const hero = document.querySelector('.hero, .case-hero');
  if (!nav || !hero) return;
  let scheduled = false;
  function update() {
    const height = nav.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--nav-height', Math.ceil(height + 12) + 'px');
    nav.classList.toggle('is-light', hero.getBoundingClientRect().bottom <= height);
    scheduled = false;
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(nav);
  update();
})();
