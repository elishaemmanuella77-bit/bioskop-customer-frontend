import Button from "./Button";

function FilmCard({ film }) {
  return (
    <article className="film-card card-hover">
      <div className="poster-placeholder">
        <span>🎞️</span>
      </div>
      <div className="film-card-body">
        <div className="card-topline">
          <span className="pill pill-gold">{film.statusFilm}</span>
          <span className="muted">{film.ratingUsia}</span>
        </div>
        <h3>{film.judul}</h3>
        <p className="film-genre">{film.genre}</p>
        <div className="meta-row">
          <span>Durasi</span>
          <strong>{film.durasiMenit} menit</strong>
        </div>
        <Button to={`/jadwal?filmId=${film.id}`} variant="secondary" className="full-width">
          Lihat Jadwal
        </Button>
      </div>
    </article>
  );
}

export default FilmCard;
