
//Whatsap Layanan Pop up
document.getElementById("form-reservasi").addEventListener("submit", function(e) {

    // Mencegah form dikirim ke server
    e.preventDefault();

    // Nomor WhatsApp admin
    const nomorAdmin = "6281228236144";

    // Mengambil data formulir
    const nama = document.getElementById("nama").value;
    const telepon = document.getElementById("telepon").value;

    const rencana = document.getElementById("rencana-reservasi");
    const tempat = document.getElementById("tempat-reservasi");

    const bukti = document.getElementById("bukti-pembayaran").files[0];

    // Memeriksa format nomor admin
    if (!/^62[0-9]{8,13}$/.test(nomorAdmin)) {
        alert("Nomor WhatsApp admin tidak valid!");
        return;
    }

    // Membuat pesan reservasi
    const pesan =
`HALO, SAYA INGIN MELAKUKAN RESERVASI

Nama: ${nama}
No. Telepon: ${telepon}
Bukti Pembayaran: ${bukti.name}

Rencana Reservasi: ${rencana.options[rencana.selectedIndex].text}
Tempat Reservasi: ${tempat.options[tempat.selectedIndex].text}

Mohon konfirmasi reservasi saya.
Terima kasih.`;

    // Membuat URL WhatsApp
    const url = "https://wa.me/6281228236144" +
                "?text=" + encodeURIComponent(pesan);

    // Membuka WhatsApp
    window.open(url, "_blank");

});

