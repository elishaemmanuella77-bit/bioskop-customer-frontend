import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert";
import FilmCard from "../components/FilmCard";
import FormInput from "../components/FormInput";
import Loading from "../components/Loading";
import { filmService } from "../api/services";
import { mapFilm, unwrapData } from "../utils/dataMapper";
import { normalizeText } from "../utils/formatters";

function FilmsPage() {
  const [films, setFilms] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("TAYANG");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await filmService.getAll();
        setFilms(unwrapData(response).map(mapFilm));
      } catch (err) {
        setError(err?.response?.data?.message || "Gagal memuat daftar film dari backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

  const filteredFilms = useMemo(() => {
    return films.filter((film) => {
      const matchSearch = normalizeText(film.judul).includes(normalizeText(search));
      const matchStatus = status === "SEMUA" || String(film.statusFilm).toUpperCase() === status;
      return matchSearch && matchStatus;
    });
  }, [films, search, status]);

  return (
    <section className="section container page-section">
      <div className="page-header">
        <p className="eyebrow">Films</p>
        <h1>Daftar Film Bioskop</h1>
        <p>Customer hanya bisa melihat film yang tersedia dari backend.</p>
      </div>

      <div className="filter-bar">
        <FormInput
          id="search"
          label="Search judul film"
          type="text"
          placeholder="Contoh: Avengers"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="form-group">
          <label htmlFor="statusFilm">Status film</label>
          <select id="statusFilm" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="TAYANG">TAYANG</option>
            <option value="SEMUA">SEMUA</option>
          </select>
        </div>
      </div>

      {loading && <Loading />}
      <Alert type="danger" message={error} />

      {!loading && !error && filteredFilms.length === 0 && (
        <div className="empty-state">Film tidak ditemukan.</div>
      )}

      <div className="film-grid">
        {filteredFilms.map((film) => <FilmCard key={film.id} film={film} />)}
      </div>
    </section>
  );
}

export default FilmsPage;
