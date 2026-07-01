// Fungsi untuk menghasilkan ID Transaksi acak setiap kali halaman dimuat
function generateRandomInvoice() {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    document.getElementById('tx-id').innerText = `KS-${randomNum}`;
}

// Fungsi Mengatur Tanggal Real-Time Transaksi Saat Ini
function setTransactionTime() {
    const tanggalSekarang = new Date();
    const opsiFormat = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    
    let waktuTerformat = tanggalSekarang.toLocaleDateString('id-ID', opsiFormat);
    document.getElementById('tx-time').innerText = `${waktuTerformat} WIB`;
}

// Fungsi Mengambil Data dari Halaman Sebelumnya (Optional)
function loadInvoiceData() {
    // Membaca nominal total tagihan terakhir dari localStorage
    // (Jika data tidak ditemukan, default diatur ke Rp 60.000)
    let subtotalData = localStorage.getItem('totalAkhirTagihan') || "60000";
    let metodeData = localStorage.getItem('metodeDipilih') || "QRIS / E-Wallet";

    document.getElementById('tx-total').innerText = `Rp ${parseInt(subtotalData).toLocaleString('id-ID')}`;
    document.getElementById('tx-method').innerText = metodeData;
}

// Fungsi Hitung Mundur Pengalihan Halaman Otomatis
function startCountdown() {
    let waktuSisa = 10; // Durasi hitung mundur dalam detik
    const timerLabel = document.getElementById('countdown-timer');

    const intervalId = setInterval(() => {
        waktuSisa--;
        timerLabel.innerText = waktuSisa;

        if (waktuSisa <= 0) {
            clearInterval(intervalId);
            // Bersihkan data lokal transaksi setelah beres
            localStorage.removeItem('isiKeranjang');
            // Alihkan halaman ke beranda utama toko
            window.location.href = "index.html"; 
        }
    }, 1000);
}

// Eksekusi semua fungsi saat struktur dokumen HTML selesai dimuat browser
window.addEventListener('DOMContentLoaded', () => {
    generateRandomInvoice();
    setTransactionTime();
    loadInvoiceData();
    startCountdown();
});