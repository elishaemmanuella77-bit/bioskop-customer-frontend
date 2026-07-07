import { useMemo, useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormInput from "../components/FormInput";
import Loading from "../components/Loading";
import TicketCard from "../components/TicketCard";
import { tiketService } from "../api/services";
import { mapTicket, unwrapData } from "../utils/dataMapper";
import { normalizeText } from "../utils/formatters";

function MyTicketPage() {
  const [query, setQuery] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const filteredTickets = useMemo(() => {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return tickets;

    return tickets.filter((ticket) => {
      return (
        normalizeText(ticket.kodeTiket).includes(normalizedQuery) ||
        normalizeText(ticket.emailCustomer).includes(normalizedQuery) ||
        normalizeText(ticket.namaCustomer).includes(normalizedQuery)
      );
    });
  }, [tickets, query]);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Email customer atau kode tiket harus diisi.");
      setTickets([]);
      setSearched(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSearched(true);

      const response = await tiketService.searchPublic(query.trim());
      const mappedTickets = unwrapData(response).map(mapTicket);
      setTickets(mappedTickets);

      if (mappedTickets.length === 0) {
        setError("Tiket tidak ditemukan untuk email atau kode tersebut.");
      }
    } catch (err) {
      setTickets([]);
      setError(err?.response?.data?.message || "Gagal mencari tiket dari backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section container page-section">
      <div className="page-header">
        <p className="eyebrow">My Ticket</p>
        <h1>Cari Tiket Kamu</h1>
        <p>Masukkan email customer atau kode tiket untuk melihat tiket setelah pembelian.</p>
      </div>

      <form className="search-card" onSubmit={handleSearch}>
        <FormInput
          id="ticketSearch"
          label="Email customer atau kode tiket"
          type="text"
          placeholder="contoh@email.com atau TKT-001"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit" disabled={loading} className="search-button">
          {loading ? "Mencari..." : "Cari Tiket"}
        </Button>
      </form>

      {loading && <Loading text="Mencari tiket..." />}
      <Alert type="danger" message={error} />

      {!loading && searched && !error && filteredTickets.length === 0 && (
        <div className="empty-state">Tiket tidak ditemukan.</div>
      )}

      <div className="ticket-list">
        {filteredTickets.map((ticket) => <TicketCard key={ticket.id || ticket.kodeTiket} ticket={ticket} />)}
      </div>
    </section>
  );
}

export default MyTicketPage;
