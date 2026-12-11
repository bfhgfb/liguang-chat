/* 仅负责启动展示与导航语义，不修改认证或数据请求。 */
(function () {
  'use strict';
  var intro = document.getElementById('du-intro');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var started = performance.now();
  var closed = false;
  function closeIntro() {
    if (closed || !intro) return;
    closed = true;
    intro.classList.add('du-exit');
    setTimeout(function () { intro.remove(); }, reduced ? 0 : 340);
  }
  function ready() {
    if (!document.querySelector('#app .shell')) return false;
    setTimeout(closeIntro, Math.max(0, (reduced ? 200 : 2100) - (performance.now() - started)));
    return true;
  }
  function enhance() {
    var nav = document.querySelector('.tabbar');
    if (!nav) return;
    nav.setAttribute('aria-label', '主导航');
    nav.querySelectorAll('.tab').forEach(function (button) {
      var active = button.classList.contains('active');
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
      button.setAttribute('aria-label', (button.querySelector('span') || button).textContent.trim());
    });
  }
  var observer = new MutationObserver(function () { if (!closed) ready(); enhance(); });
  observer.observe(document.getElementById('app'), { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  ready();
  enhance();
  /* 即便原应用初始化失败，也不会留下无法退出的遮罩。 */
  setTimeout(closeIntro, 6000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && performance.now() - started > 6000) closeIntro();
  });
})();
