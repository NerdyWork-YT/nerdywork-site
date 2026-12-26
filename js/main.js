(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const videoCards = document.querySelectorAll(".video-card");
  const modal = document.getElementById("video-modal");
  const modalDialog = document.getElementById("modal-dialog");
  const modalTitle = document.getElementById("modal-title");
  const modalFrame = document.getElementById("modal-iframe");
  const modalClose = document.getElementById("modal-close");
  const modalYouTube = document.getElementById("modal-youtube");
  let lastFocus = null;

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      videoCards.forEach(function (card) {
        const cats = (card.getAttribute("data-cats") || "").split(/\s+/);
        const show = filter === "all" || cats.indexOf(filter) !== -1;
        card.hidden = !show;
      });
    });
  });

  function openModal(id, title, isShort) {
    lastFocus = document.activeElement;
    modalTitle.textContent = title;
    modalDialog.classList.toggle("short", Boolean(isShort));
    modalYouTube.href = isShort
      ? "https://www.youtube.com/shorts/" + encodeURIComponent(id)
      : "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
    modalFrame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1";
    modal.hidden = false;
    modalClose.focus();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    modalFrame.src = "";
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  document.querySelectorAll(".thumb-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(
        button.getAttribute("data-id"),
        button.getAttribute("data-title") || "Video",
        button.getAttribute("data-short") === "true"
      );
    });
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
})();
