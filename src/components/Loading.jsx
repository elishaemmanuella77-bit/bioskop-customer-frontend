function Loading({ text = "Memuat data..." }) {
  return (
    <div className="loading-box">
      <div className="spinner" aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}

export default Loading;
