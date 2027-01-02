// No layout reads during startup. The page is fully visible without JavaScript.
(() => {
  const bar = document.querySelector('.reading-progress');
  const topLink = document.querySelector('.back-top');
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nativeProgress = window.CSS?.supports('animation-timeline: scroll(root block)');
  const wide = matchMedia('(min-width: 1340px)');
  root.classList.add('motion');

  // Observe the top boundary instead of reading scrollY on every desktop frame.
  const top = document.getElementById?.('top');
  const observeTop = top && 'IntersectionObserver' in window;
  if (observeTop) {
    new IntersectionObserver(([entry]) => {
      topLink.classList.toggle('available', !entry.isIntersecting);
    }, {rootMargin:'480px 0px 0px'}).observe(top);
  }

  // Only the fallback progress bar needs a scroll-height calculation.
  const fallback = () => !nativeProgress || reduced.matches;
  let pending = false;
  function paint() {
    pending = false;
    const y = scrollY;
    if (fallback()) {
      const range = y > 0 ? root.scrollHeight - root.clientHeight : 0;
      bar.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, y / range) : 0) + ')';
    }
    if (!observeTop && wide.matches) topLink.classList.toggle('available', y > 480);
  }
  function schedule() {
    if (!pending) requestAnimationFrame(paint);
    pending = true;
  }
  function onScroll() {
    if (fallback() || (!observeTop && wide.matches)) schedule();
  }
  const resize = 'ResizeObserver' in window ? new ResizeObserver(onScroll) : null;
  function syncProgress() {
    if (fallback() || !observeTop) {
      addEventListener('scroll', onScroll, {passive:true});
      if (fallback()) resize?.observe(document.body);
      else resize?.disconnect();
      if (document.body) onScroll();
    } else {
      removeEventListener('scroll', onScroll);
      resize?.disconnect();
      bar.style.removeProperty('transform');
    }
  }
  syncProgress();
  reduced.addEventListener?.('change', syncProgress);
  if (!observeTop) wide.addEventListener?.('change', onScroll);

  if (!('IntersectionObserver' in window)) return;
  const hero = document.querySelector('.hero');
  if (hero?.classList) {
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
    const scene = hero.querySelector('.document-scene');
    visibility.observe(hero);
    if (scene) visibility.observe(scene);
    hero.addEventListener?.('animationend', event => {
      if (event.target === hero || event.target === scene) visibility.unobserve(event.target);
    });
  }
  if (reduced.matches) return;
  // Ignore initially visible items without synchronously measuring their positions.
  const waiting = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    let card = 0;
    for (const {target:item,isIntersecting} of entries) {
      if (!isIntersecting) {
        waiting.add(item);
        continue;
      }
      observer.unobserve(item);
      if (!waiting.has(item) || reduced.matches || item.matches(':focus-within')) continue;
      if (item.matches('.service-card')) item.style.animationDelay = Math.min(card++, 3) * 75 + 'ms';
      item.addEventListener('focusin', () => item.classList.remove('arrive'), {once:true});
      item.classList.add('arrive');
    }
  });
  document.querySelectorAll('.section-heading,.service-card,.steps > li,.sample-card,.scope-card,.cta-panel,.faq-grid,.quality-grid,.policy > p,.about-grid p')
    .forEach(item => observer.observe(item));
})();
