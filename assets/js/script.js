/* 1. Scroll ke atas halaman */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* 2. Menampilkan pesan informasi */
function showInfo(message) {
  alert(message);
}

/* 3. Konfirmasi sebelum membuka link eksternal */
function confirmExternalLink(url) {
  const confirmOpen = confirm(
    "Anda akan membuka situs eksternal. Lanjutkan?"
  );

  if (confirmOpen) {
    window.open(url, "_blank");
  }
}

/* 4. Menandai menu navbar yang sedang aktif */
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-link");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});

/* 5. Toggle tampil / sembunyi teks (opsional untuk edukasi / FAQ tambahan) */
function toggleText(elementId) {
  const element = document.getElementById(elementId);

  if (!element) return;

  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

/* 6. Scroll to Top Button - tampil saat scroll */
window.addEventListener("scroll", function () {
  const scrollBtn = document.getElementById("scrollTopBtn");

  if (!scrollBtn) return;

  if (window.scrollY > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});
