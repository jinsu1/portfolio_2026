document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // 스크롤 진입 애니메이션
  const revealItems = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));

  // 현재 보고 있는 섹션에 맞춰 우측(모바일은 하단) 메뉴 활성화
  const sections = document.querySelectorAll("[data-section]");
  const navLinks = document.querySelectorAll(".side-nav__link");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = entry.target.id;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-42% 0px -42% 0px", threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));

  // 스킬 바는 화면에 들어왔을 때 한 번만 채워집니다.
  const skillItems = document.querySelectorAll(".skill-item");
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const bar = entry.target.querySelector(".skill-track i");
      const level = bar ? Number(bar.dataset.level) : 0;
      if (bar) bar.style.setProperty("--level", Math.max(0, Math.min(100, level)));
      entry.target.classList.add("is-animated");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  skillItems.forEach((item) => skillObserver.observe(item));

  // 앵커 메뉴 클릭 시 부드럽게 이동
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", link.getAttribute("href"));
    });
  });

  // 동영상 자동재생이 제한된 브라우저를 위한 재생 재시도
  const backgroundVideo = document.querySelector(".background__video");
  if (backgroundVideo) {
    const playPromise = backgroundVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        backgroundVideo.setAttribute("poster", "");
      });
    }
  }
});
