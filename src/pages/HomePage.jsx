import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FilmCard from "../components/FilmCard";
import JadwalCard from "../components/JadwalCard";
import Loading from "../components/Loading";
import { filmService, jadwalService } from "../api/services";
import { mapFilm, mapJadwal, unwrapData } from "../utils/dataMapper";

function HomePage() {
  const [films, setFilms] = useState([]);
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError("");

        const [filmResponse, jadwalResponse] = await Promise.all([
          filmService.getAll(),
          jadwalService.getAll(),
        ]);

        const mappedFilms = unwrapData(filmResponse).map(mapFilm);
        const mappedJadwal = unwrapData(jadwalResponse).map(mapJadwal);

        setFilms(mappedFilms.filter((film) => String(film.statusFilm).toUpperCase() === "TAYANG").slice(0, 4));
        setJadwal(mappedJadwal.slice(0, 3));
      } catch (err) {
        setError(err?.response?.data?.message || "Gagal memuat data home dari backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Customer Bioskop</p>
            <h1>Selamat Datang di Bioskop</h1>
            <p>
              Temukan film yang sedang tayang, cek jadwal terdekat, dan beli tiket bioskop tanpa login.
            </p>
            <div className="hero-actions">
              <Button to="/films">Lihat Film</Button>
              <Button to="/beli-tiket" variant="outline">Beli Tiket</Button>
            </div>
          </div>
          <div className="hero-panel">
            <div className="cinema-screen">NOW SHOWING</div>
            <div className="seat-map">
              {Array.from({ length: 24 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Film</p>
            <h2>Film yang Sedang Tayang</h2>
          </div>
          <Button to="/films" variant="ghost">Lihat Semua</Button>
        </div>

        {loading && <Loading />}
        <Alert type="danger" message={error} />

        {!loading && !error && films.length === 0 && (
          <div className="empty-state">Belum ada film yang sedang tayang dari backend.</div>
        )}

        <div className="film-grid">
          {films.map((film) => <FilmCard key={film.id} film={film} />)}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Jadwal</p>
              <h2>Jadwal Terdekat</h2>
            </div>
            <Button to="/jadwal" variant="ghost">Lihat Jadwal</Button>
          </div>

          {!loading && !error && jadwal.length === 0 && (
            <div className="empty-state">Belum ada jadwal tayang dari backend.</div>
          )}

          <div className="jadwal-list">
            {jadwal.map((item) => <JadwalCard key={item.id} jadwal={item} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
