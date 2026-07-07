import Button from "./Button";
import { formatDate, formatRupiah, formatTime } from "../utils/formatters";

function JadwalCard({ jadwal }) {
  return (
    <article className="jadwal-card card-hover">
      <div className="jadwal-header">
        <div>
          <p className="eyebrow">Jadwal Tayang</p>
          <h3>{jadwal.judulFilm}</h3>
        </div>
        <span className="pill pill-dark">Studio {jadwal.studio}</span>
      </div>

      <div className="jadwal-grid">
        <div>
          <span>Tanggal</span>
          <strong>{formatDate(jadwal.tanggalTayang)}</strong>
        </div>
        <div>
          <span>Jam</span>
          <strong>{formatTime(jadwal.jamTayang)}</strong>
        </div>
        <div>
          <span>Harga Tiket</span>
          <strong>{formatRupiah(jadwal.hargaTiket)}</strong>
        </div>
        <div>
          <span>Kursi Tersedia</span>
          <strong>{jadwal.kursiTersedia}</strong>
        </div>
      </div>

      <Button to={`/beli-tiket?jadwalId=${jadwal.id}`} variant="primary" className="full-width">
        Beli Tiket
      </Button>
    </article>
  );
}

export default JadwalCard;
