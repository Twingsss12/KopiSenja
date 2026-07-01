// Simulasi Data Pembelian Mock (diambil dari halaman menu sebelumnya)
// Di project asli, kamu bisa oper data ini via localStorage
let dummyCartItems = [
    { nama: "Kopi Susu Senja", harga: 18000, jumlah: 2 },
    { nama: "Matcha Latte", harga: 22000, jumlah: 1 }
];

let subtotal = 0;
let biayaLayanan = 2000;
let totalAkhirTagihan = 0;

// Fungsi me-render list orderan ke kolom ringkasan saat halaman dimuat
function renderSummary() {
    const listContainer = document.getElementById('summary-items-list');
    listContainer.innerHTML = '';
    subtotal = 0;

    dummyCartItems.forEach(item => {
        subtotal += (item.harga * item.jumlah);
        const row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML = `
            <span>${item.nama} x${item.jumlah}</span>
            <span>Rp ${(item.harga * item.jumlah).toLocaleString('id-ID')}</span>
        `;
        listContainer.appendChild(row);
    });

    totalAkhirTagihan = subtotal + biayaLayanan;
    document.getElementById('subtotal-val').innerText = `Rp ${subtotal.toLocaleString('id-ID')}`;
    document.getElementById('total-val').innerText = `Rp ${totalAkhirTagihan.toLocaleString('id-ID')}`;
}

// Handler Trigger Pengiriman Form Payment
function eksekusiPembayaran(event) {
    event.preventDefault(); // Mencegah reload

    const overlay = document.getElementById('processingOverlay');
    const loadingBox = document.getElementById('processing-box');
    const instructionBox = document.getElementById('instruction-box');
    const metodeDipilih = document.querySelector('input[name="gateway"]:checked').value;

    // Tampilkan screen overlay loading
    overlay.style.display = 'flex';
    loadingBox.style.display = 'block';
    instructionBox.style.display = 'none';

    // Simulasi loading memproses koneksi API payment gateway selama 2 detik
    setTimeout(() => {
        loadingBox.style.display = 'none';
        
        if (metodeDipilih === 'cash') {
            // Jika memilih cash/tunai di kasir, tidak butuh petunjuk transfer, langsung lempar ke WA
            selesaikanKeWhatsApp();
        } else {
            // Jika transfer atau elektronik, tampilkan instruksi bayar spesifik
            tampilkanInstruksiDinamis(metodeDipilih);
            instructionBox.style.display = 'block';
        }
    }, 2000);
}

// Fungsi Mengubah Isi Instruksi berdasarkan Opsi yang Dipilih
function tampilkanInstruksiDinamis(metode) {
    document.getElementById('ins-total').innerText = `Rp ${totalAkhirTagihan.toLocaleString('id-ID')}`;
    const contentArea = document.getElementById('ins-dynamic-content');
    contentArea.innerHTML = '';

    if (metode === 'qris') {
        document.getElementById('ins-title').innerText = "Pembayaran via QRIS";
        contentArea.innerHTML = `
            <p style="font-size:12px; color:#aaa; margin-bottom:10px;">Pindai QRIS di bawah melalui Ovo, GoPay, Dana atau Mobile Banking Anda:</p>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=KopiSenjaGate" class="qris-frame" alt="QR Code">
            <p style="font-size:11px; color:#aaa; margin-top:10px;">Simpan bukti transaksi setelah berhasil melakukan transfer.</p>
        `;
    } else if (metode === 'va') {
        document.getElementById('ins-title').innerText = "Pembayaran Virtual Account";
        contentArea.innerHTML = `
            <p style="font-size:12px; color:#aaa;">Gunakan nomor Virtual Account Bank BCA berikut untuk mentransfer:</p>
            <div class="va-box">8077708123456789</div>
            <p style="font-size:11px; color:#888;">*Batas pembayaran maksimum adalah 15 menit dari sekarang.</p>
        `;
    }
}

// Fungsi Final: Melempar Rekap Nota Terproses Langsung ke Admin Toko via WA
function selesaikanKeWhatsApp() {
    const waAdmin = "6281234567890"; // Ganti dengan nomor WA tokomu
    const nama = document.getElementById('pay-nama').value;
    const waUser = document.getElementById('pay-wa').value;
    const lokasi = document.getElementById('pay-detail-lokasi').value;
    const metode = document.querySelector('input[name="gateway"]:checked').value;

    let textMetode = (metode === 'cash') ? 'Bayar di Kasir (Cash)' : `Transfer / E-Wallet (${metode.toUpperCase()})`;

    let teksWA = `*PEMBERITAHUAN PESANAN BARU - KOPI SENJA*\n`;
    teksWA += `====================================\n`;
    teksWA += `👤 *Nama:* ${nama}\n`;
    teksWA += `📞 *No WhatsApp:* ${waUser}\n`;
    teksWA += `📍 *Meja/Alamat:* ${lokasi}\n`;
    teksWA += `💳 *Metode:* ${textMetode}\n`;
    teksWA += `====================================\n\n`;
    teksWA += `*Rincian Menu Belanjaan:*\n`;

    dummyCartItems.forEach(item => {
        teksWA += `- ${item.nama} (x${item.jumlah}) = Rp ${(item.harga * item.jumlah).toLocaleString('id-ID')}\n`;
    });

    teksWA += `\n➕ Biaya Layanan: Rp ${biayaLayanan.toLocaleString('id-ID')}`;
    teksWA += `\n*TOTAL AKHIR TAGIHAN: Rp ${totalAkhirTagihan.toLocaleString('id-ID')}*\n`;
    teksWA += `====================================\n\n`;
    teksWA += `_Status: Menunggu konfirmasi pesanan diproses oleh admin._`;

    let urlFinal = `https://wa.me/${waAdmin}?text=${encodeURIComponent(teksWA)}`;
    
    // Reset overlay layout
    document.getElementById('processingOverlay').style.display = 'none';
    
    // Buka WhatsApp di jendela/tab baru
    window.open(urlFinal, '_blank');
}

// Jalankan render summary saat halaman payment diakses pertama kali
window.onload = renderSummary;