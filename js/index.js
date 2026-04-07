var typed = new Typed(".txt-role", {
  strings: [
    " ",
    "Website Developer",
    "Mobile App Developer",
    "UI/UX Enthusiast",
  ],
  typeSpeed: 40,
  backSpeed: 70,
  loop: true,
  onComplete: (self) => {
    self.cursor.remove();
  },
});

var name_typed = new Typed(".text-bg", {
  strings: ["Jay Michael"],
  typeSpeed: 70,
  backSpeed: 50,
  loop: false,
  onComplete: (self) => {
    self.cursor.remove();
  },
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
const headerHeight = 70;

function highlightNav() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - headerHeight;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  navLinks.forEach((link) => {
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightNav);

highlightNav();

// PWA install prompt handling
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault(); // Prevent Chrome from showing the default prompt
  deferredPrompt = e;
  console.log("PWA install ready");
  // Optional: show your own install button if you want
  const installBtn = document.querySelector("#install-btn");
  if (installBtn) installBtn.style.display = "block";
});

document.querySelector("#install-btn")?.addEventListener("click", () => {
  if (deferredPrompt) {
    deferredPrompt.prompt(); // Show Chrome install prompt
    deferredPrompt.userChoice.then((choiceResult) => {
      console.log(choiceResult.outcome); // accepted or dismissed
      deferredPrompt = null;
    });
  }
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("service-worker.js")
    .then(() => console.log("Service Worker Registered"))
    .catch((err) => console.log(err));
}
