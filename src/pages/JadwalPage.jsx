import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Alert from "../components/Alert";
import FormInput from "../components/FormInput";
import JadwalCard from "../components/JadwalCard";
import Loading from "../components/Loading";
import { filmService, jadwalService } from "../api/services";
import { mapFilm, mapJadwal, unwrapData } from "../utils/dataMapper";

function JadwalPage() {
  const [searchParams] = useSearchParams();
  const selectedFilmIdFromUrl = searchParams.get("filmId") || "";

  const [films, setFilms] = useState([]);
  const [jadwalList, setJadwalList] = useState([]);
  const [filmId, setFilmId] = useState(selectedFilmIdFromUrl);
  const [tanggal, setTanggal] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const [filmResponse, jadwalResponse] = await Promise.all([
          filmService.getAll(),
          jadwalService.getAll(),
        ]);

        setFilms(unwrapData(filmResponse).map(mapFilm));
        setJadwalList(unwrapData(jadwalResponse).map(mapJadwal));
      } catch (err) {
        setError(err?.response?.data?.message || "Gagal memuat jadwal dari backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredJadwal = useMemo(() => {
    return jadwalList.filter((jadwal) => {
      const matchFilm = !filmId || String(jadwal.filmId) === String(filmId);
      const matchTanggal = !tanggal || String(jadwal.tanggalTayang).startsWith(tanggal);
      return matchFilm && matchTanggal;
    });
  }, [jadwalList, filmId, tanggal]);

  return (
    <section className="section container page-section">
      <div className="page-header">
        <p className="eyebrow">Jadwal</p>
        <h1>Jadwal Tayang</h1>
        <p>Pilih film dan tanggal untuk menemukan jadwal yang cocok.</p>
      </div>

      <div className="filter-bar">
        <div className="form-group">
          <label htmlFor="filmId">Filter film</label>
          <select id="filmId" value={filmId} onChange={(e) => setFilmId(e.target.value)}>
            <option value="">Semua film</option>
            {films.map((film) => (
              <option key={film.id} value={film.id}>{film.judul}</option>
            ))}
          </select>
        </div>
        <FormInput
          id="tanggal"
          label="Filter tanggal"
          type="date"
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
        />
      </div>

      {loading && <Loading />}
      <Alert type="danger" message={error} />

      {!loading && !error && filteredJadwal.length === 0 && (
        <div className="empty-state">Jadwal tidak ditemukan.</div>
      )}

      <div className="jadwal-list">
        {filteredJadwal.map((jadwal) => <JadwalCard key={jadwal.id} jadwal={jadwal} />)}
      </div>
    </section>
  );
}

export default JadwalPage;
