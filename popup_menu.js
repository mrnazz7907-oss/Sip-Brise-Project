
// Mengambil elemen popup
const productPopup = document.getElementById("product-popup");

// Mengambil elemen informasi produk
const popupImage = document.getElementById("popup-product-image");
const popupName = document.getElementById("popup-product-name");
const popupDescription = document.getElementById("popup-product-description");
const popupPrice = document.getElementById("popup-product-price");

// Mengambil tombol
const closePopup = document.getElementById("close-product-popup");
const orderButton = document.getElementById("popup-order-button");

// Mengambil area menu
const productArea = document.querySelector(".content");

// Ketika kartu produk diklik
productArea.addEventListener("click", function(event) {

    const card = event.target.closest(".product-card");

    if (!card) return;

    // Mengambil data produk
    const image = card.querySelector("img");
    const name = card.querySelector("h5").textContent.trim();
    const price = card.querySelector("p").textContent.trim();

    const description = card.dataset.description ||
        `Menu ${name} pilihan Brise dengan cita rasa khas.`;

    // Memasukkan data ke popup
    popupImage.src = image.src;
    popupImage.alt = image.alt;

    popupName.textContent = name;
    popupDescription.textContent = description;
    popupPrice.textContent = price;

 // Membuat pesan WhatsApp
const message = `Halo Brise, saya ingin memesan ${name} dengan harga ${price}.`;

// Membuka WhatsApp
orderButton.href =
    "https://wa.me/6281228236144?text=" + encodeURIComponent(message);

orderButton.target = "_blank";
orderButton.rel = "noopener noreferrer";

    // Menampilkan popup
    productPopup.showModal();

    
});

// Tombol Back
closePopup.addEventListener("click", function() {
    productPopup.close();
});

// Klik bagian luar popup untuk menutup
productPopup.addEventListener("click", function(event) {
    if (event.target === productPopup) {
        productPopup.close();
    }
});
