// Data Array untuk menampung item keranjang belanja
let keranjang = [];

// Fungsi Buka-Tutup Sidebar Keranjang
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    sidebar.classList.toggle('open');
}

// Fungsi Menambahkan Menu ke Keranjang
function tambahKeKeranjang(namaItem, hargaItem) {
    // Cek apakah produk sudah ada di keranjang
    const itemAda = keranjang.find(item => item.nama === namaItem);

    if (itemAda) {
        itemAda.jumlah += 1;
    } else {
        keranjang.push({
            nama: namaItem,
            harga: hargaItem,
            jumlah: 1
        });
    }

    perbaruiTampilanKeranjang();
}

// Fungsi Sinkronisasi Data ke Tampilan HTML
function perbaruiTampilanKeranjang() {
    const containerItem = document.getElementById('cart-items');
    const totalCount = document.getElementById('cart-count');
    const totalHargaLabel = document.getElementById('cart-total');

    // Reset isi kontainer
    containerItem.innerHTML = '';

    let totalHarga = 0;
    let totalBarang = 0;

    if (keranjang.length === 0) {
        containerItem.innerHTML = '<p class="empty-text">Keranjang masih kosong.</p>';
    } else {
        keranjang.forEach(item => {
            totalBarang += item.jumlah;
            totalHarga += (item.harga * item.jumlah);

            // Buat element html per item belanjaan
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div>
                    <strong>${item.nama}</strong><br>
                    <small>${item.jumlah} x Rp ${item.harga.toLocaleString('id-ID')}</small>
                </div>
                <div>Rp ${(item.harga * item.jumlah).toLocaleString('id-ID')}</div>
            `;
            containerItem.appendChild(div);
        });
    }

    // Update angka badge & total harga
    totalCount.innerText = totalBarang;
    totalHargaLabel.innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;
}

// Fungsi Checkout Langsung terhubung ke WhatsApp Toko
function checkoutWhatsApp() {
    if (keranjang.length === 0) {
        alert("Keranjang Anda masih kosong!");
        return;
    }

    let nomorWA = "6281234567890"; // Ganti dengan nomor WA Cafe kamu
    let teksPesan = "*Pesanan Kopi Senja*\n\n";

    let total = 0;
    keranjang.forEach(item => {
        teksPesan += `- ${item.nama} (${item.jumlah}x) = Rp ${(item.harga * item.jumlah).toLocaleString('id-ID')}\n`;
        total += (item.harga * item.jumlah);
    });

    teksPesan += `\n*Total Pembayaran: Rp ${total.toLocaleString('id-ID')}*`;
    
    // Encode teks pesan agar aman di URL browser
    let urlWhatsApp = `https://wa.me/${nomorWA}?text=${encodeURIComponent(teksPesan)}`;
    
    // Buka tab baru menuju WhatsApp
    window.open(urlWhatsApp, '_blank');
}
document.addEventListener('DOMContentLoaded', () => {
    const galleryContainer = document.getElementById('interactive-gallery');
    const mainImage = document.querySelector('.main-img');
    const subImage = document.querySelector('.sub-img');

    // Menangkap pergerakan mouse di atas area galeri foto
    galleryContainer.addEventListener('mousemove', (e) => {
        // Mendapatkan ukuran koordinat dimensi bounding box elemen galeri
        const rect = galleryContainer.getBoundingClientRect();
        
        // Kalkulasi titik tengah elemen (pusat rotasi koordinat 0,0)
        const x = e.clientX - rect.left - (rect.width / 2);
        const y = e.clientY - rect.top - (rect.height / 2);

        // Transformasi pergerakan halus (pembagi mengontrol tingkat kelembutan/sensitivitas tilt)
        const tiltX = (y / rect.height) * 15; 
        const tiltY = (x / rect.width) * -15;

        // Menggerakkan gambar utama dan sub gambar secara berlawanan (Efek Kedalaman Kedut/Parallax)
        mainImage.style.transform = `translate(${x * 0.03}px, ${y * 0.03}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        subImage.style.transform = `translate(${x * -0.05}px, ${y * -0.05}px)`;
    });

    // Mengembalikan posisi gambar ke semula (Reset) saat mouse keluar dari area galeri
    galleryContainer.addEventListener('mouseleave', () => {
        mainImage.style.transform = 'translate(0px, 0px) rotateX(0deg) rotateY(0deg)';
        subImage.style.transform = 'translate(0px, 0px)';
        mainImage.style.transition = 'transform 0.5s ease';
        subImage.style.transition = 'transform 0.5s ease';
    });

    // Menghapus efek transisi transisi saat mouse masuk kembali agar gerakan terasa responsif/real-time
    galleryContainer.addEventListener('mouseenter', () => {
        mainImage.style.transition = 'none';
        subImage.style.transition = 'none';
    });
});