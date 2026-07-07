import Button from "../components/Button";

function NotFoundPage() {
  return (
    <section className="section container page-section narrow-page center-text not-found-page">
      <div className="not-found-code">404</div>
      <p className="eyebrow">Halaman Tidak Ditemukan</p>
      <h1>Oops, halaman ini tidak tersedia.</h1>
      <p>Route yang kamu buka tidak ada di frontend customer bioskop.</p>
      <Button to="/">Kembali ke Home</Button>
    </section>
  );
}

export default NotFoundPage;
