// /law-office/script/ui.js
(() => {
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== 1) モバイルメニュー =====
  const btn = document.querySelector('[data-menu-btn]');
  const drawer = document.querySelector('[data-drawer]');
  if (btn && drawer) {
    btn.addEventListener('click', () => drawer.classList.toggle('hidden'));
    // メニュー内リンククリックで自動クローズ
    drawer.querySelectorAll('a[href]').forEach(a => {
      a.addEventListener('click', () => drawer.classList.add('hidden'));
    });
  }

  // ===== 2) 現在ページのナビを自動ハイライト =====
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a[href]').forEach(a => {
    const url = a.getAttribute('href');
    // 同一ドメイン相対リンクのみ対象
    if (!url || url.startsWith('#') || url.startsWith('http')) return;
    if (url === here) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
  });

  // ===== 3) スムーススクロール（ヘッダ分オフセット） =====
  const header = document.querySelector('header');
  const headerH = () => (header ? header.getBoundingClientRect().height : 0);
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - headerH() - 8;
      if (prefersReduce) {
        window.scrollTo(0, y);
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      history.replaceState(null, '', id);
    });
  });

  // ===== 4) スクロールでふわっと表示 =====
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    reveals.forEach(el => {
      el.classList.add('opacity-0', 'translate-y-3', 'transition', 'duration-700', 'ease-out', 'will-change-transform');
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) {
          target.classList.remove('opacity-0', 'translate-y-3');
          io.unobserve(target);
        }
      });
    }, { threshold: 0.12, rootMargin: '40px 0px' });
    reveals.forEach(el => io.observe(el));
  }

  // ===== 5) ボタンの押下微アニメ =====
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('mousedown', () => b.classList.add('pressed'));
    b.addEventListener('mouseleave', () => b.classList.remove('pressed'));
    b.addEventListener('mouseup', () => b.classList.remove('pressed'));
    b.addEventListener('blur', () => b.classList.remove('pressed'));
  });
})();
