/**
 * Vertex Property Consultants — Full Property Listings Page
 */
(function () {
  "use strict";

  const C = SITE_CONFIG;
  const P = typeof PROPERTIES_CONFIG !== "undefined" ? PROPERTIES_CONFIG : {};
  let activeCategory = 0;
  let closeMobileNav = function () {};

  function renderPropertyCard(item, currency) {
    const card = PropertyShared.buildPropertyCard(item, currency, {
      createImage,
      variant: "full",
    });
    card.classList.add("reveal", "is-visible");
    return card;
  }

  function applyTheme() {
    const { colors, fonts, borderRadius, animation } = C.theme;
    const root = document.documentElement;

    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`, value);
    });

    root.style.setProperty("--font-display", fonts.display);
    root.style.setProperty("--font-body", fonts.body);
    root.style.setProperty("--radius-sm", borderRadius.sm);
    root.style.setProperty("--radius-md", borderRadius.md);
    root.style.setProperty("--radius-lg", borderRadius.lg);
    root.style.setProperty("--radius-xl", borderRadius.xl);
    root.style.setProperty("--radius-full", borderRadius.full);
    root.style.setProperty("--duration", animation.duration);
    root.style.setProperty("--ease", animation.easing);

    if (C.theme.mode === "light") {
      document.body.classList.add("theme-light");
    }
  }

  function createImage(src, alt, className) {
    const img = document.createElement("img");
    img.className = className;
    img.src = src;
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function renderItems(categoryIndex) {
    const grid = document.getElementById("portfolio-items-grid");
    const category = P.categories[categoryIndex];
    const currency = P.currency || "₹";

    if (!grid || !category) return;

    grid.innerHTML = "";
    grid.style.opacity = "0";
    grid.style.transform = "translateY(12px)";

    category.items.forEach((item, i) => {
      const card = renderPropertyCard(item, currency);
      card.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`;
      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      grid.style.transition = "opacity 0.4s var(--ease), transform 0.4s var(--ease)";
      grid.style.opacity = "1";
      grid.style.transform = "translateY(0)";
    });
  }

  function isMobileCategoryNav() {
    return window.matchMedia("(max-width: 1023px)").matches;
  }

  function scrollCategoryTabIntoView(index, instant) {
    if (!isMobileCategoryNav()) return;

    const container = document.getElementById("portfolio-categories");
    const wrap = document.getElementById("portfolio-categories-wrap");
    const tabs = container?.querySelectorAll(".portfolio__tab");
    const tab = tabs?.[index];
    const total = tabs?.length || 0;

    if (!container || !tab || total === 0) return;

    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);

    function applyScroll(left) {
      container.scrollTo({
        left,
        behavior: instant ? "auto" : "smooth",
      });
    }

    if (index === 0) {
      applyScroll(0);
    } else if (index === total - 1) {
      applyScroll(maxScroll);
    } else {
      const tabCenter = tab.offsetLeft + tab.offsetWidth / 2;
      const targetScroll = tabCenter - container.clientWidth / 2;
      applyScroll(Math.max(0, Math.min(maxScroll, targetScroll)));
    }

    if (wrap) {
      wrap.classList.toggle("is-scroll-start", index === 0);
      wrap.classList.toggle("is-scroll-end", index === total - 1);
    }
  }

  function setActiveCategory(index, updateHash, options) {
    if (!P.categories[index]) return;

    activeCategory = index;
    const tabs = document.querySelectorAll(".portfolio__tab");

    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    renderItems(index);

    if (options?.scroll !== false) {
      requestAnimationFrame(() => scrollCategoryTabIntoView(index, options?.instant));
    }

    if (updateHash !== false && P.categories[index].id) {
      history.replaceState(null, "", `#${P.categories[index].id}`);
    }
  }

  function getCategoryIndexFromHash() {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return 0;
    const idx = P.categories.findIndex((c) => c.id === hash);
    return idx >= 0 ? idx : 0;
  }

  function renderCategories() {
    const container = document.getElementById("portfolio-categories");

    P.categories.forEach((category, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `portfolio__tab${i === activeCategory ? " is-active" : ""}`;
      btn.textContent = category.name;
      btn.dataset.index = i;
      btn.dataset.id = category.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === activeCategory ? "true" : "false");
      btn.addEventListener("click", () => setActiveCategory(i));
      container.appendChild(btn);
    });
  }

  function renderNavbar() {
    const logoEl = document.getElementById("navbar-logo");
    const { logo } = C.site;

    if (logo.type === "image" && logo.image) {
      const img = createImage(logo.image, logo.imageAlt, "navbar__logo-img");
      img.loading = "eager";
      logoEl.appendChild(img);
    } else {
      logoEl.innerHTML = `<span class="navbar__logo-text">${logo.text || C.site.name}</span>`;
    }

    const nav = document.getElementById("navbar-nav");
    const mobileNav = document.getElementById("navbar-mobile-nav");

    P.categories.forEach((cat, i) => {
      const a = document.createElement("a");
      a.className = "navbar__link";
      a.href = `#${cat.id}`;
      a.textContent = cat.name;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveCategory(i);
        document.getElementById("portfolio-items-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      nav.appendChild(a);

      const ma = document.createElement("a");
      ma.className = "navbar__mobile-link";
      ma.href = `#${cat.id}`;
      ma.textContent = cat.name;
      ma.addEventListener("click", (e) => {
        e.preventDefault();
        closeMobileNav();
        setActiveCategory(i);
      });
      mobileNav.appendChild(ma);
    });

    const cta = document.getElementById("navbar-cta");
    cta.textContent = C.navbar.cta.label;
    cta.href = "index.html" + (C.navbar.cta.href || "#contact");
  }

  function renderPageHeader() {
    const page = P.page || {};
    document.getElementById("portfolio-page-title").textContent = page.title || "Property Portfolio";
    document.getElementById("portfolio-page-subtitle").textContent = page.subtitle || "";

    const back = document.getElementById("portfolio-back");
    back.href = page.backHref || "index.html#properties";
    document.getElementById("portfolio-back-label").textContent = page.backLabel || "Back to Home";
  }

  function renderFooter() {
    const footer = document.getElementById("footer");
    footer.innerHTML = `
      <div class="container">
        <div class="footer__bottom footer__bottom--center">
          <p class="footer__copyright">${C.footer.copyright}</p>
          <a href="${P.page?.backHref || "index.html#properties"}" class="footer__back-link">${P.page?.backLabel || "Back to Home"}</a>
        </div>
      </div>
    `;
  }

  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("navbar-toggle");
    const mobile = document.getElementById("navbar-mobile");
    let savedScrollY = 0;

    closeMobileNav = function () {
      toggle.setAttribute("aria-expanded", "false");
      mobile.classList.remove("is-open");
      toggle.classList.remove("is-active");
      navbar.classList.remove("navbar--nav-open");
      mobile.setAttribute("aria-hidden", "true");
      document.body.classList.remove("nav-open");
      document.body.style.top = "";
      window.scrollTo(0, savedScrollY);
    };

    function openMobileNav() {
      savedScrollY = window.scrollY;
      toggle.setAttribute("aria-expanded", "true");
      mobile.classList.add("is-open");
      toggle.classList.add("is-active");
      navbar.classList.add("navbar--nav-open");
      mobile.setAttribute("aria-hidden", "false");
      document.body.classList.add("nav-open");
      document.body.style.top = `-${savedScrollY}px`;
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) closeMobileNav();
      else openMobileNav();
    });

    document.getElementById("navbar-mobile-close")?.addEventListener("click", closeMobileNav);
    mobile.addEventListener("click", (e) => {
      if (e.target === mobile) closeMobileNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobile.classList.contains("is-open")) closeMobileNav();
    });

    window.addEventListener("hashchange", () => {
      setActiveCategory(getCategoryIndexFromHash(), false);
    });
  }

  function initStickyCategories() {
    const wrap = document.getElementById("portfolio-categories-wrap");
    const navbar = document.getElementById("navbar");
    if (!wrap) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        wrap.classList.toggle("is-stuck", !entry.isIntersecting);
      },
      { rootMargin: `-${navbar.offsetHeight}px 0px 0px 0px`, threshold: 0 }
    );

    const sentinel = document.createElement("div");
    sentinel.className = "portfolio__sentinel";
    wrap.parentNode.insertBefore(sentinel, wrap);
    observer.observe(sentinel);
  }

  function init() {
    applyTheme();
    renderPageHeader();
    renderNavbar();
    renderCategories();
    renderFooter();
    initNavbar();
    initStickyCategories();
    PropertyShared.initPropertyPhotosModal();

    activeCategory = getCategoryIndexFromHash();
    setActiveCategory(activeCategory, false, { instant: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
