// 모바일 메뉴 열기/닫기
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open);
  });
})();

// 메인 배너 슬라이드 (5초마다 자동 전환)
(function () {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.hero-dots button');
  if (slides.length < 2) return;
  var i = 0, timer;
  function show(n) {
    slides[i].classList.remove('active'); if (dots[i]) dots[i].classList.remove('active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('active'); if (dots[i]) dots[i].classList.add('active');
  }
  function start() { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 5000); }
  dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); start(); }); });
  var prev = document.querySelector('.hero-prev'), next = document.querySelector('.hero-next');
  if (prev) prev.addEventListener('click', function () { show(i - 1); start(); });
  if (next) next.addEventListener('click', function () { show(i + 1); start(); });
  start();
})();

// 갤러리 사진 크게 보기 (같은 창에서 열리고, 뒤로가기/ESC/바깥 클릭으로 닫힘)
(function () {
  var box = document.querySelector('.lightbox');
  if (!box) return;
  var img = box.querySelector('img'), cap = box.querySelector('figcaption');
  function open(a, push) {
    img.src = a.getAttribute('href'); img.alt = a.dataset.title || '';
    cap.textContent = a.dataset.title || '';
    box.hidden = false; document.body.style.overflow = 'hidden';
    if (push) history.pushState({ lightbox: true }, '', '#photo');
  }
  function hide() { box.hidden = true; document.body.style.overflow = ''; }
  document.querySelectorAll('.lightbox-link').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(a, true); });
  });
  function close() { if (history.state && history.state.lightbox) history.back(); else hide(); }
  box.addEventListener('click', function (e) { if (e.target !== img) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  window.addEventListener('popstate', function () { if (!box.hidden) hide(); });
  if (location.hash === '#photo') history.replaceState(null, '', location.pathname);
})();

// 이메일/전화번호 복원 (크롤러 방지: HTML에는 뒤집힌 문자열만 들어 있음)
(function () {
  document.querySelectorAll('.protect').forEach(function (el) {
    var v = el.getAttribute('data-p').split('').reverse().join('').replace('~', '@');
    var a = document.createElement('a');
    a.textContent = v;
    a.href = (el.getAttribute('data-t') === 'tel' ? 'tel:' + v.replace(/[^0-9+]/g, '') : 'mailto:' + v);
    el.replaceWith(a);
  });
})();

// 주소에 #위치가 있으면 글꼴/이미지 로딩이 끝난 뒤 다시 정확히 그 위치로 스크롤
(function () {
  if (!location.hash) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function go() {
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 96;
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  }
  go();
  window.addEventListener('load', function () { go(); setTimeout(go, 300); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
})();
