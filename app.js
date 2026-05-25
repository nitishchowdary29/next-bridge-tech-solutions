const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const primaryNav = document.querySelector("[data-primary-nav]");
const contactForm = document.querySelector("[data-contact-form]");

function updateHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeMenu() {
  primaryNav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

menuButton.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = `New website inquiry from ${data.get("name") || "Next Bridge Tech Solutions visitor"}`;
  const body = [
    `Name: ${data.get("name") || ""}`,
    `Email: ${data.get("email") || ""}`,
    `Company: ${data.get("company") || ""}`,
    `Service: ${data.get("service") || ""}`,
    "",
    "Message:",
    data.get("message") || ""
  ].join("\n");

  window.location.href = `mailto:hr@nextbridgetechapp.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
