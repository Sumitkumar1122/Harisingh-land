const menuButton = document.querySelector(".menu, .menu-button");
const nav = document.querySelector(".navbar nav, .nav-links");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.contains("nav-links")
      ? nav.classList.toggle("open")
      : nav.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", open);
    menuButton.textContent = open ? "×" : "☰";
  });
}

const filters = document.querySelectorAll(".filters button");
const photos = document.querySelectorAll(".gallery-grid figure");
filters.forEach((button) =>
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    photos.forEach((photo) =>
      photo.classList.toggle(
        "hidden",
        button.dataset.filter !== "all" &&
          photo.dataset.category !== button.dataset.filter,
      ),
    );
  }),
);

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("formMessage").textContent =
      "Thank you! We will contact you soon.";
    contactForm.reset();
  });
}

const newsletter = document.getElementById("newsletter-form");
if (newsletter) {
  newsletter.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector(".subscription-message").textContent =
      "Thank you for subscribing!";
    newsletter.reset();
  });
}

const loadMore = document.getElementById("load-more");
if (loadMore) {
  loadMore.addEventListener("click", () => {
    loadMore.textContent = "All photos are loaded ✓";
  });
}

document.querySelectorAll("footer").forEach((footer) => {
  if (!footer.innerHTML.trim())
    footer.innerHTML =
      '<div class="footer-brand"><a class="brand" href="index.html"><span class="mark">❋</span><span><strong>Harisingh Land</strong></span></a><p>Empowering farmers with knowledge, resources and solutions for a better tomorrow.</p></div><div><h3>Quick Links</h3><a href="index.html">Home</a><a href="about.html">About Us</a><a href="services.html">Services</a></div><div><h3>Contact Us</h3><p>☎ +91 76528 78131</p><p>✉ info@harisinghland.com</p><p>⌖ Harisingh Farm Road, India</p></div>';
});
