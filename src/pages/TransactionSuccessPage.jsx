import { useLocation } from "react-router-dom";
import Button from "../components/Button";
import { formatDate, formatRupiah, formatTime } from "../utils/formatters";
import { getLastTransaction } from "../utils/storage";

function TransactionSuccessPage() {
  const location = useLocation();
  const transaction = location.state || getLastTransaction();

  if (!transaction) {
    return (
      <section className="section container page-section narrow-page center-text">
        <div className="success-icon muted-icon">?</div>
        <h1>Belum Ada Data Transaksi</h1>
        <p>Silakan beli tiket terlebih dahulu untuk melihat halaman sukses transaksi.</p>
        <Button to="/beli-tiket">Beli Tiket</Button>
      </section>
    );
  }

  return (
    <section className="section container page-section narrow-page center-text">
      <div className="success-icon">✓</div>
      <p className="eyebrow">Transaksi Sukses</p>
      <h1>Pembelian Berhasil</h1>
      <p>Tiket kamu berhasil diproses oleh backend.</p>

      <div className="success-card">
        <div>
          <span>Nama Customer</span>
          <strong>{transaction.namaCustomer}</strong>
        </div>
        <div>
          <span>Judul Film</span>
          <strong>{transaction.judulFilm}</strong>
        </div>
        <div>
          <span>Jadwal Tayang</span>
          <strong>{formatDate(transaction.tanggalTayang)} · {formatTime(transaction.jamTayang)}</strong>
        </div>
        <div>
          <span>Jumlah Tiket</span>
          <strong>{transaction.jumlahTiket}</strong>
        </div>
        <div>
          <span>Total Harga</span>
          <strong>{formatRupiah(transaction.totalHarga)}</strong>
        </div>
        <div>
          <span>Metode Pembayaran</span>
          <strong>{transaction.metodePembayaran}</strong>
        </div>
        <div>
          <span>Status Transaksi</span>
          <strong>{transaction.statusTransaksi}</strong>
        </div>
      </div>

      <div className="button-row center-row">
        <Button to="/">Kembali ke Home</Button>
        <Button to="/jadwal" variant="outline">Lihat Jadwal Lain</Button>
      </div>
    </section>
  );
}

export default TransactionSuccessPage;
