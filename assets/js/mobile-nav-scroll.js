document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".mobile-nav");

  if (!nav) return;

  let lastScrollTop = window.scrollY || document.documentElement.scrollTop;

  window.addEventListener("scroll", function () {
    const scrollTop = Math.max(
      0,
      window.scrollY || document.documentElement.scrollTop
    );

    // ページ最上部ではナビを通常表示にする
    if (scrollTop <= 0) {
      nav.classList.remove("scrolled-down", "nav-hidden");
      nav.classList.add("scrolled-up");
      lastScrollTop = 0;
      return;
    }

    // 最上部以外では表示状態に戻す
    nav.classList.remove("nav-hidden");

    if (scrollTop > lastScrollTop) {
      // 下スクロール → 半透明
      nav.classList.remove("scrolled-up");
      nav.classList.add("scrolled-down");
    } else if (scrollTop < lastScrollTop) {
      // 上スクロール → 通常表示
      nav.classList.remove("scrolled-down");
      nav.classList.add("scrolled-up");
    }

    lastScrollTop = scrollTop;
  }, { passive: true });
});