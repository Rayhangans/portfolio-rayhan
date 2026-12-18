// Interaksi sederhana untuk portofolio Rayhan

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const navItems = document.querySelectorAll(".nav-link");
const header = document.querySelector(".site-header");
const progressBar = document.querySelector("#scrollProgress");
const toTopButton = document.querySelector("#toTop");

// Menu navigasi untuk layar HP
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Update progress halaman, header, dan tombol kembali ke atas
function handleScroll() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
  header.classList.toggle("scrolled", window.scrollY > 20);
  toTopButton.classList.toggle("visible", window.scrollY > 450);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

toTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animasi elemen saat masuk ke layar
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// Menandai menu sesuai bagian yang sedang dibaca
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
}

const typingText = document.getElementById("typing-text");

const words = [
  "Mahasiswa Informatika",
  "Web Developer Pemula",
  "Programmer yang Terus Belajar"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingText.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 50 : 100;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

if (typingText) {
  typeEffect();
}


// =================================
// PROJECT DETAIL POPUP
// =================================

const projectDetails = {
  portfolio: {
    title: "Personal Portfolio",
    description:
      "Website pribadi yang dibuat untuk memperkenalkan profil, kemampuan, pengalaman belajar, dan hasil karya saya. Website ini dikembangkan dengan tampilan responsif dan animasi interaktif.",
    tech: "HTML • CSS • JavaScript",
    purpose:
      "Menampilkan identitas dan perjalanan saya dalam mempelajari dunia pemrograman."
  },

  rumora: {
    title: "Rumora",
    description:
      "Rumora merupakan konsep sistem informasi untuk membantu pengelolaan data barang, harga, persediaan stok, dan aktivitas penjualan.",
    tech: "Python • Flask • MySQL",
    purpose:
      "Membantu proses pengelolaan persediaan barang agar lebih terstruktur dan efisien."
  },

  library: {
    title: "Aplikasi Perpustakaan",
    description:
      "Rancangan aplikasi perpustakaan yang mencakup pengelolaan data buku, anggota, peminjaman, pengembalian, serta denda.",
    tech: "Java • UML • PBO",
    purpose:
      "Menerapkan konsep Pemrograman Berorientasi Objek dalam sebuah aplikasi perpustakaan."
  }
};

const projectCards = document.querySelectorAll("[data-project]");

const modal = document.createElement("div");
modal.className = "project-modal";

modal.innerHTML = `
  <div class="project-modal-content"
       role="dialog"
       aria-modal="true"
       aria-labelledby="modal-title">
    <button class="project-modal-close"
            aria-label="Tutup popup">&times;</button>
    <p class="eyebrow">DETAIL PROYEK</p>
    <h2 id="modal-title"></h2>
    <p id="modal-description"></p>
    <p id="modal-purpose"></p>
    <div class="modal-tech" id="modal-tech"></div>
  </div>
`;

document.body.appendChild(modal);

const closeModal = () => {
  modal.classList.remove("active");
};

projectCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-haspopup", "dialog");

  function openProject() {
    const project = projectDetails[card.dataset.project];

    if (!project) return;

    document.getElementById("modal-title").textContent =
      project.title;

    document.getElementById("modal-description").textContent =
      project.description;

    document.getElementById("modal-purpose").textContent =
      "Tujuan: " + project.purpose;

    document.getElementById("modal-tech").textContent =
      "Teknologi: " + project.tech;

    modal.classList.add("active");
  }

  card.addEventListener("click", openProject);

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject();
    }
  });
});

modal.querySelector(".project-modal-close")
  .addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// =================================
// DARK MODE & LIGHT MODE
// =================================

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

// Gunakan tema tersimpan, atau dark mode sebagai tema awal
const initialTheme = savedTheme || "dark";

document.documentElement.setAttribute("data-theme", initialTheme);

// Atur ikon tombol sesuai tema
function updateThemeButton(theme) {
  if (theme === "dark") {
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Aktifkan tema terang");
  } else {
    themeToggle.textContent = "🌙";
    themeToggle.setAttribute("aria-label", "Aktifkan tema gelap");
  }
}

updateThemeButton(initialTheme);

// Ganti tema saat tombol diklik
themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);

  localStorage.setItem("portfolio-theme", newTheme);

  updateThemeButton(newTheme);
});

// Tahun footer otomatis mengikuti tahun sekarang
document.querySelector("#year").textContent = new Date().getFullYear();
