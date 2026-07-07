import { formatDate, formatTime } from "../utils/formatters";

function TicketCard({ ticket }) {
  return (
    <article className="ticket-card">
      <div className="ticket-left">
        <p className="eyebrow">Kode Tiket</p>
        <h3>{ticket.kodeTiket}</h3>
        <p>{ticket.namaCustomer}</p>
      </div>
      <div className="ticket-main">
        <h3>{ticket.judulFilm}</h3>
        <div className="ticket-info-grid">
          <div>
            <span>Tanggal</span>
            <strong>{formatDate(ticket.tanggalTayang)}</strong>
          </div>
          <div>
            <span>Jam</span>
            <strong>{formatTime(ticket.jamTayang)}</strong>
          </div>
          <div>
            <span>Studio</span>
            <strong>{ticket.studio}</strong>
          </div>
          <div>
            <span>Kursi</span>
            <strong>{ticket.nomorKursi}</strong>
          </div>
        </div>
      </div>
      <div className="ticket-status">
        <span className="pill pill-gold">{ticket.statusTiket}</span>
      </div>
    </article>
  );
}

export default TicketCard;
