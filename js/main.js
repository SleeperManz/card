(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function setImage(el, src, label) {
    if (!el) return;
    if (src) {
      el.style.backgroundImage = `url("${src}")`;
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
      const placeholder = $(".placeholder-label", el);
      if (placeholder) placeholder.remove();
    } else {
      el.innerHTML = `<span class="placeholder-label">${label}</span>`;
    }
  }

  function renderLinks() {
    $("#commissionStatus").textContent = SITE_DATA.commissionStatus;
    $("#artistName").textContent = SITE_DATA.artistName;
    $("#brandName").textContent = SITE_DATA.brandName;
    $("#introText").textContent = SITE_DATA.intro;
    $("#footerText").textContent = SITE_DATA.footer;
    $("#socialLinks").innerHTML = SITE_DATA.links.map(link => `
      <a class="social-link" href="${link.url || "#"}" target="_blank" rel="noopener">
        <span class="social-icon">${link.icon ? `<img src="${link.icon}" alt="" aria-hidden="true">` : "↗"}</span>${link.label}
      </a>`).join("");
    setImage($("#coverImage"), SITE_DATA.images.cover, "COVER IMAGE PLACEHOLDER");
    setImage($("#avatarImage"), SITE_DATA.images.avatar, "AVATAR");
    const backgroundLayer = $(".site-background");
    if (SITE_DATA.images.background) {
      // Resolve asset paths against index.html, not css/style.css.
      // URL() also safely encodes spaces in filenames such as "znaw shop.webp".
      const backgroundUrl = new URL(SITE_DATA.images.background, document.baseURI).href;
      const backgroundProbe = new Image();
      backgroundProbe.onload = () => {
        backgroundLayer.style.setProperty(
          "--site-background-image",
          `url("${backgroundUrl.replace(/["\\\\]/g, "\\\\$&")}")`
        );
        backgroundLayer.classList.add("has-background-image");
      };
      backgroundProbe.onerror = () => {
        backgroundLayer.style.removeProperty("--site-background-image");
        backgroundLayer.classList.remove("has-background-image");
        console.error("[Sleeper Manz] Background image could not be loaded:", backgroundUrl,
          "Check that the file exists inside assets/ and that its filename and extension match js/data.js exactly.");
      };
      backgroundProbe.src = backgroundUrl;
    } else {
      backgroundLayer.style.removeProperty("--site-background-image");
      backgroundLayer.classList.remove("has-background-image");
      console.warn("[Sleeper Manz] No background path configured in SITE_DATA.images.background.");
    }
  }

  function getYouTubeEmbedUrl(input) {
    if (!input || input === "#") return "";
    try {
      const url = new URL(input);
      let videoId = "";
      if (url.hostname.includes("youtu.be")) {
        videoId = url.pathname.split("/").filter(Boolean)[0] || "";
      } else if (url.pathname.startsWith("/embed/")) {
        videoId = url.pathname.split("/")[2] || "";
      } else if (url.pathname.startsWith("/shorts/")) {
        videoId = url.pathname.split("/")[2] || "";
      } else {
        videoId = url.searchParams.get("v") || "";
      }
      if (!videoId) return "";
      const params = new URLSearchParams({
        rel: "0",
        modestbranding: "1",
        playsinline: "1"
      });
      // A localhost/hosted HTTP origin gives YouTube a valid embedding context.
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        params.set("origin", window.location.origin);
      }
      return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
    } catch {
      // Also accept a raw YouTube video ID.
      return /^[a-zA-Z0-9_-]{11}$/.test(input)
        ? `https://www.youtube.com/embed/${input}?rel=0&modestbranding=1&playsinline=1&origin=${encodeURIComponent(window.location.origin)}`
        : "";
    }
  }

  function renderPortfolio() {
    $("#portfolioContent").innerHTML = SITE_DATA.portfolio.map(section => {
      const embedUrl = section.videoPlayer ? getYouTubeEmbedUrl(section.videoUrl) : "";
      const video = section.videoPlayer ? `
        <div class="youtube-player">
          ${embedUrl
            ? `<iframe
                src="${embedUrl}"
                title="${section.videoLabel || "YouTube video player"}"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen></iframe>`
            : `<div class="youtube-empty">
                <span class="youtube-play-icon">▶</span>
                <strong>YOUTUBE PLAYER</strong>
                <span>Add your YouTube video URL in <code>js/data.js</code></span>
              </div>`}
        </div>` : "";
      const items = (section.items || []).map(item => `
        <button class="portfolio-item image-placeholder" type="button"
           data-image="${item.image || ""}" aria-label="View ${item.label}"
           ${item.image ? "" : "disabled"}>
          ${item.image ? "" : `<span class="placeholder-label">${item.label}</span>`}
        </button>`).join("");
      return `<section class="portfolio-section">
        <h2 class="section-title">${section.title}</h2>
        ${video}
        ${items ? `<div class="portfolio-grid">${items}</div>` : ""}
      </section>`;
    }).join("");
    // Apply supplied portfolio image paths after the placeholder markup is built.
    const imageEls = $$(".portfolio-item", $("#portfolioContent"));
    const dataItems = SITE_DATA.portfolio.flatMap(section => section.items || []);
    imageEls.forEach((el, index) => {
      const item = dataItems[index];
      if (item && item.image) {
        el.style.backgroundImage = `url("${item.image}")`;
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
        el.querySelector(".placeholder-label")?.remove();
      }
    });
  }

  function renderPrices() {
    $("#paymentNote").textContent = SITE_DATA.paymentNote;
    $("#drawRules").innerHTML = SITE_DATA.drawRules.map(rule => `
      <article class="draw-card"><h3>${rule.title}</h3><p>${rule.text}</p></article>`).join("");
    $("#priceContent").innerHTML = SITE_DATA.prices.map(group => {
      let content = "";
      if (group.type === "table") {
        const table = `<table class="price-table">
          <thead><tr>${group.columns.map((col, i) => `<th class="${i === 2 ? "revision" : ""}">${col}</th>`).join("")}</tr></thead>
          <tbody>${group.rows.map(row => `<tr>${row.map((cell, i) => `<td class="${i === 2 ? "revision" : ""}">${cell}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>`;
        if (group.artwork === "character") {
          // The supplied SVG already contains the complete price table and character.
          // Render it as a single artwork to avoid duplicating its labels and prices.
          content = `<div class="character-price-art">
            <img class="character-art-image" src="assets/character-price-art.svg" alt="Character illustration price list">
          </div>`;
        } else {
          content = table;
        }
      } else {
        content = `<ul class="price-list">${group.rows.map(row => `<li><span>${row[0]}</span><strong>${row[1]}</strong></li>`).join("")}</ul>`;
      }
      return `<section class="price-group"><h2 class="section-title">${group.title}</h2>${content}</section>`;
    }).join("");
    $("#pricingFootnote").textContent = SITE_DATA.pricingFootnote;
  }

  function renderTos() {
    $("#tosIntro").textContent = SITE_DATA.tos.intro;
    $("#tosContent").innerHTML = `
      <div class="tos-alert"><strong>${SITE_DATA.tos.alertTitle}</strong><br>${SITE_DATA.tos.alert}</div>
      ${SITE_DATA.tos.sections.map(section => `
        <section class="tos-section">
          <h3>${section.title}</h3>
          <ul>${section.items.map(item => `<li>${item}</li>`).join("")}</ul>
        </section>`).join("")}`;
    $("#lastUpdated").textContent = SITE_DATA.tos.lastUpdated;
  }

  function setupTabs() {
    $$(".tab-button").forEach(button => {
      button.addEventListener("click", () => {
        const tab = button.dataset.tab;
        $$(".tab-button").forEach(item => item.classList.toggle("active", item === button));
        $$(".tab-panel").forEach(panel => panel.classList.toggle("active", panel.id === `panel-${tab}`));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function setupPortfolioLightbox() {
    const modal = $("#portfolioLightbox");
    const image = $("#lightboxImage");
    const closeButton = $("#closeLightbox");

    const close = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      image.src = "";
      document.body.style.overflow = "";
    };

    $("#portfolioContent").addEventListener("click", event => {
      const item = event.target.closest(".portfolio-item[data-image]");
      if (!item || !item.dataset.image) return;
      image.src = item.dataset.image;
      image.alt = item.getAttribute("aria-label") || "Portfolio preview";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    });

    closeButton.addEventListener("click", close);
    modal.addEventListener("click", event => {
      if (event.target === modal) close();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  function setupImageProtection() {
    // Deterrent only: this blocks casual context-menu saving and image dragging.
    document.addEventListener("contextmenu", event => {
      if (event.target.closest("img, .portfolio-item, .cover-placeholder, .profile-avatar, .site-background")) {
        event.preventDefault();
      }
    });
    document.addEventListener("dragstart", event => {
      if (event.target.closest("img, .portfolio-item, .cover-placeholder, .profile-avatar")) {
        event.preventDefault();
      }
    });
  }

  function setupModal() {
    const modal = $("#tosModal");
    const open = () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $("#closeTos").focus();
    };
    const close = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      $("#openTos").focus();
    };
    $("#openTos").addEventListener("click", open);
    $("#closeTos").addEventListener("click", close);
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) close(); });
  }

  renderLinks();
  renderPortfolio();
  renderPrices();
  renderTos();
  setupTabs();
  setupModal();
  setupPortfolioLightbox();
  setupImageProtection();
})();
