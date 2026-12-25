// Nomor WhatsApp kedai dalam format internasional, tanpa tanda plus atau spasi.
const whatsappNumber = "6289519330398";

// Mengambil elemen navigasi agar bisa dibuka dan ditutup di ponsel.
const navbar = document.querySelector(".navbar");
const navbarNav = document.querySelector(".navbar-nav");
const menuToggle = document.querySelector("#hamburger-menu");

// Menutup menu ponsel dan mengembalikan status tombolnya.
function closeNavigation() {
    navbarNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
    document.body.classList.remove("nav-open");
}

// Saat tombol menu ditekan, buka atau tutup daftar navigasi.
menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Buka navigasi" : "Tutup navigasi");
    navbarNav.classList.toggle("active", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
});

// Tutup menu ponsel setelah salah satu tautan dipilih.
navbarNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
});

// Tutup menu jika pengguna menekan area di luar bilah navigasi.
document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) {
        closeNavigation();
    }
});

// Tombol Pesan membuat pesan WhatsApp berisi nama minuman yang dipilih.
document.querySelectorAll(".order-button").forEach((button) => {
    button.addEventListener("click", () => {
        const itemName = button.dataset.order;
        const message = `Halo Kopi Elroy, saya ingin pesan ${itemName}.`;
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
});

// Formulir kontak menyusun pesan dari nama dan isi pesan pengunjung.
const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#contactName").value.trim();
    const message = document.querySelector("#contactMessage").value.trim();
    const text = `Halo Kopi Elroy, saya ${name}. ${message}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
