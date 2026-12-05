document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileDrawer.hasAttribute("hidden");
      if (isHidden) {
        mobileDrawer.removeAttribute("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileDrawer.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Demo Request Modal
  const demoModal = document.getElementById("demoModal");
  const openModalBtns = document.querySelectorAll(".open-demo-modal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const demoForm = document.getElementById("demoForm");
  const formSuccess = document.getElementById("formSuccess");

  const openModal = () => {
    if (!demoModal) return;
    demoModal.removeAttribute("hidden");
    if (mobileDrawer) mobileDrawer.setAttribute("hidden", "");
  };

  const closeModal = () => {
    if (!demoModal) return;
    demoModal.setAttribute("hidden", "");
  };

  openModalBtns.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

  if (demoModal) {
    demoModal.addEventListener("click", (e) => {
      if (e.target === demoModal) closeModal();
    });
  }

  if (demoForm && formSuccess) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      demoForm.setAttribute("hidden", "");
      formSuccess.removeAttribute("hidden");
    });
  }
});
