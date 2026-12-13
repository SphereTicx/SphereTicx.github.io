(() => {

  const links = [...document.querySelectorAll(".primary-nav__link")];
  const mobileNav = document.querySelector(".mobile-nav");

  function markDestination() {
    links.forEach(link => {
      const active = link.hash === (location.hash || "#inicio");
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  markDestination();
  window.addEventListener("hashchange", markDestination);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mobileNav.open) {
      mobileNav.open = false;
      mobileNav.querySelector("summary").focus();
    }
  });
  document.addEventListener("click", event => {
    if (!mobileNav.contains(event.target)) mobileNav.open = false;
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.open = false;
    });
  });
})();

