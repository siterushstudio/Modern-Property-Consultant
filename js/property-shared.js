/**
 * Vertex Property Consultants — Shared property card & photo gallery logic
 * Used by main.js (homepage) and properties-page.js (portfolio)
 */
const PropertyShared = (function () {
  "use strict";

  let propertyPhotosIndex = 0;
  let propertyPhotosList = [];
  let propertyPhotosTitle = "";
  let modalScrollY = 0;

  const PHOTOS_BTN_SVG = `
    <svg class="property-card__photos-btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="1"/>
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
      <path d="M21 15l-5-5L5 21"/>
    </svg>`;

  function getPropertiesConfig() {
    return typeof PROPERTIES_CONFIG !== "undefined" ? PROPERTIES_CONFIG : {};
  }

  function lockBodyScroll() {
    modalScrollY = window.scrollY || document.documentElement.scrollTop;
    document.body.style.top = `-${modalScrollY}px`;
    document.body.classList.add("modal-open");
  }

  function unlockBodyScroll() {
    const y = modalScrollY;
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    document.body.style.top = "";
    document.body.classList.remove("modal-open");
    window.scrollTo(0, y);
    root.style.scrollBehavior = previousBehavior;
  }

  function formatPropertyPrice(item, currency) {
    if (item.priceDisplay) return item.priceDisplay;
    const value = item.price;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) return "";
      if (/^[₹]|^Rs\.?\s|^INR\s/i.test(trimmed)) return trimmed;
      return `${currency}${trimmed}`;
    }
    if (typeof value === "number") {
      const label = item.priceLabel ? ` ${item.priceLabel}` : "";
      return `${currency}${value}${label}`;
    }
    return "";
  }

  function getPropertyDetails(item) {
    if (item.details) return item.details;
    if (Array.isArray(item.detailsList)) return item.detailsList.join(" · ");
    const parts = [];
    if (item.area) parts.push(item.area);
    if (item.bedrooms != null) parts.push(`${item.bedrooms} Bedroom${item.bedrooms === 1 ? "" : "s"}`);
    if (item.bathrooms != null) parts.push(`${item.bathrooms} Bathroom${item.bathrooms === 1 ? "" : "s"}`);
    return parts.join(" · ");
  }

  function getPhotosSectionConfig() {
    return getPropertiesConfig().photosSection || {};
  }

  function getPropertyPhotos(item) {
    if (Array.isArray(item.photos) && item.photos.length) {
      return item.photos;
    }
    if (item.image?.url) {
      return [{ url: item.image.url, alt: item.image.alt || item.name || "", caption: "" }];
    }
    return [];
  }

  function getPropertyCardImage(item, photos) {
    if (item.image?.url) {
      return { url: item.image.url, alt: item.image.alt || item.name || "" };
    }
    if (photos[0]) {
      return { url: photos[0].url, alt: photos[0].alt || item.name || "" };
    }
    return { url: "", alt: item.name || "" };
  }

  function getImageBaseKey(url) {
    if (!url) return "";
    try {
      return new URL(url).pathname;
    } catch {
      return url.split("?")[0];
    }
  }

  function getCardPhotoStartIndex(item, photos) {
    const cardKey = getImageBaseKey(item.image?.url);
    if (!cardKey) return 0;
    const idx = photos.findIndex((photo) => getImageBaseKey(photo.url) === cardKey);
    return idx >= 0 ? idx : 0;
  }

  function getPhotosButtonHtml(photosConfig) {
    const label = photosConfig.viewMoreLabel || "View More Photos";
    return `
      <button type="button" class="property-card__photos-btn" aria-label="${label}">
        ${PHOTOS_BTN_SVG}
        <span>${label}</span>
      </button>`;
  }

  function openPropertyPhotosModal(photos, propertyName, index) {
    const modal = document.getElementById("property-photos-modal");
    if (!modal || !photos.length) return;

    propertyPhotosList = photos;
    propertyPhotosTitle = propertyName || "";
    propertyPhotosIndex = Math.max(0, Math.min(index, photos.length - 1));

    updatePropertyPhotosModal();
    modal.hidden = false;
    lockBodyScroll();
    requestAnimationFrame(() => modal.classList.add("is-active"));
    document.getElementById("property-photos-modal-close")?.focus({ preventScroll: true });
  }

  function closePropertyPhotosModal() {
    const modal = document.getElementById("property-photos-modal");
    if (!modal) return;

    modal.classList.remove("is-active");
    unlockBodyScroll();
    setTimeout(() => {
      modal.hidden = true;
    }, 400);
  }

  function updatePropertyPhotosModal() {
    const photo = propertyPhotosList[propertyPhotosIndex];
    if (!photo) return;

    const img = document.getElementById("property-photos-modal-image");
    const caption = document.getElementById("property-photos-modal-caption");
    const title = document.getElementById("property-photos-modal-title");

    if (!img || !caption || !title) return;

    img.src = photo.url;
    img.alt = photo.alt || propertyPhotosTitle;
    caption.textContent = photo.caption || "";
    caption.hidden = !photo.caption;
    title.textContent = propertyPhotosTitle;
  }

  function propertyPhotosPrev() {
    if (!propertyPhotosList.length) return;
    propertyPhotosIndex = (propertyPhotosIndex - 1 + propertyPhotosList.length) % propertyPhotosList.length;
    updatePropertyPhotosModal();
  }

  function propertyPhotosNext() {
    if (!propertyPhotosList.length) return;
    propertyPhotosIndex = (propertyPhotosIndex + 1) % propertyPhotosList.length;
    updatePropertyPhotosModal();
  }

  function bindPropertyCardGallery(card, item, photos) {
    const btn = card.querySelector(".property-card__photos-btn");
    const media = card.querySelector(".property-card__media--clickable");
    const startIndex = getCardPhotoStartIndex(item, photos);

    function openGallery() {
      openPropertyPhotosModal(photos, item.name, startIndex);
    }

    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      openGallery();
    });

    media?.addEventListener("click", (e) => {
      if (e.target.closest(".property-card__photos-btn")) return;
      openGallery();
    });

    media?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGallery();
      }
    });
  }

  function getListingDetailsHtml(details) {
    if (!details) return "";
    return `<p class="property-card__details property-card__details--listing">${details}</p>`;
  }

  function buildPropertyCard(item, currency, options) {
    const { createImage, extraClass = "", variant = "full" } = options;
    const price = formatPropertyPrice(item, currency);
    const details = getPropertyDetails(item);
    const photos = getPropertyPhotos(item);
    const cardImage = getPropertyCardImage(item, photos);
    const photosConfig = getPhotosSectionConfig();
    const hasGallery = photos.length > 1;
    const isListing = variant === "listing";
    const isHome = variant === "home";

    const article = document.createElement("article");
    article.className = [
      "property-card",
      isListing ? "property-card--listing" : isHome ? "property-card--home" : "property-card--full",
      extraClass,
    ]
      .filter(Boolean)
      .join(" ");

    const nameTag = isListing || isHome ? "h3" : "h4";
    const categoryHtml =
      (isHome || isListing) && item.categoryName
        ? `<span class="property-card__category">${item.categoryName}</span>`
        : "";

    const metaHtml = isListing
      ? `
        <div class="property-card__meta property-card__meta--listing">
          <span class="property-card__price">${price}</span>
          ${getListingDetailsHtml(details)}
        </div>`
      : `
        <div class="property-card__meta">
          <span class="property-card__price">${price}</span>
          ${details ? `<p class="property-card__details">${details}</p>` : ""}
        </div>`;

    article.innerHTML = `
      <div class="property-card__media property-card__media--full${hasGallery ? " property-card__media--clickable" : ""}"${hasGallery ? ' role="button" tabindex="0" aria-label="View property photos"' : ""}>
        ${createImage(cardImage.url, cardImage.alt, "property-card__image").outerHTML}
        <div class="property-card__overlay"></div>
        ${categoryHtml}
        ${hasGallery ? getPhotosButtonHtml(photosConfig) : ""}
      </div>
      <div class="property-card__body">
        <span class="property-card__location">${item.location || ""}</span>
        <${nameTag} class="property-card__name">${item.name}</${nameTag}>
        ${metaHtml}
      </div>
    `;

    if (hasGallery) {
      bindPropertyCardGallery(article, item, photos);
    }

    return article;
  }

  function initPropertyPhotosModal() {
    const modal = document.getElementById("property-photos-modal");
    if (!modal) return;

    document.getElementById("property-photos-modal-close")?.addEventListener("click", closePropertyPhotosModal);
    document.getElementById("property-photos-modal-backdrop")?.addEventListener("click", closePropertyPhotosModal);
    document.getElementById("property-photos-modal-prev")?.addEventListener("click", propertyPhotosPrev);
    document.getElementById("property-photos-modal-next")?.addEventListener("click", propertyPhotosNext);

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closePropertyPhotosModal();
      if (e.key === "ArrowLeft") propertyPhotosPrev();
      if (e.key === "ArrowRight") propertyPhotosNext();
    });

    let touchStartX = 0;
    const container = modal.querySelector(".gallery-modal__container");
    container?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    container?.addEventListener(
      "touchend",
      (e) => {
        if (modal.hidden) return;
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) < 50) return;
        if (diff > 0) propertyPhotosPrev();
        else propertyPhotosNext();
      },
      { passive: true }
    );
  }

  return {
    formatPropertyPrice,
    getPropertyDetails,
    getPropertyPhotos,
    getPropertyCardImage,
    getPhotosSectionConfig,
    bindPropertyCardGallery,
    buildPropertyCard,
    initPropertyPhotosModal,
  };
})();
