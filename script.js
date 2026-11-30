
// FILTER PROYEK
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.getElementById("emptyMessage");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Mengaktifkan tombol yang dipilih
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;
        let visibleCount = 0;

        // Menampilkan proyek sesuai kategori
        projectCards.forEach(card => {
            const category = card.dataset.category;

            if (selectedCategory === "all" ||
                category === selectedCategory) {

                card.classList.remove("hidden");
                visibleCount++;

            } else {
                card.classList.add("hidden");
            }
        });

        // Pesan jika proyek tidak ditemukan
        emptyMessage.style.display =
            visibleCount === 0 ? "block" : "none";
    });
});


// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

// Menutup menu setelah salah satu link dipilih
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
    });
});
