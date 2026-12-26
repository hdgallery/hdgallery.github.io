
    document.querySelectorAll(".case-card").forEach((card) => {
      const btn = card.querySelector(".case-header-btn");
      const pill = card.querySelector(".expand-pill");

      btn.addEventListener("click", () => {
        const nextExpanded = card.getAttribute("data-expanded") !== "true";
        card.setAttribute("data-expanded", String(nextExpanded));
        btn.setAttribute("aria-expanded", String(nextExpanded));
        pill.textContent = nextExpanded ? "Collapse" : "Expand All";
      });
    });

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    document.querySelectorAll(".photo-frame img").forEach((img) => {
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        const item = img.closest(".photo-item");
        const captionText = item ? item.querySelector(".photo-caption")?.textContent.trim() : "";
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = captionText || img.alt;
        lightbox.classList.add("open");
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightboxImg.src = "";
    }

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  