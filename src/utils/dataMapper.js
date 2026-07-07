export const unwrapData = (responseOrData) => {
  const data = responseOrData?.data ?? responseOrData;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.results)) return data.results;

  return [];
};

export const unwrapObject = (responseOrData) => {
  const data = responseOrData?.data ?? responseOrData;
  return data?.data && !Array.isArray(data.data) ? data.data : data;
};

export const getEntityId = (entity, ...keys) => {
  for (const key of ["id", ...keys]) {
    if (entity?.[key] !== undefined && entity?.[key] !== null) return entity[key];
  }
  return "";
};

export const getFilmTitle = (film) => {
  if (!film) return "-";
  return film.judul || film.title || film.namaFilm || film.name || "-";
};

export const mapFilm = (film) => ({
  raw: film,
  id: getEntityId(film, "filmId"),
  judul: film?.judul || film?.title || film?.namaFilm || "Tanpa Judul",
  genre: film?.genre || "-",
  durasiMenit: film?.durasiMenit || film?.durasi || "-",
  ratingUsia: film?.ratingUsia || film?.rating || "-",
  statusFilm: film?.statusFilm || film?.status || "-",
});

export const mapJadwal = (jadwal) => {
  const film = jadwal?.film || jadwal?.movie || jadwal?.filmResponse || null;
  const filmId = getEntityId(film, "filmId") || jadwal?.filmId;

  return {
    raw: jadwal,
    id: getEntityId(jadwal, "jadwalTayangId", "jadwalId"),
    filmId,
    judulFilm:
      jadwal?.judulFilm ||
      jadwal?.filmJudul ||
      jadwal?.filmTitle ||
      getFilmTitle(film),
    tanggalTayang:
      jadwal?.tanggalTayang ||
      jadwal?.tanggal ||
      jadwal?.tanggalJadwal ||
      jadwal?.showDate ||
      "",
    jamTayang:
      jadwal?.jamTayang ||
      jadwal?.jam ||
      jadwal?.waktuTayang ||
      jadwal?.showTime ||
      "",
    studio: jadwal?.studio || jadwal?.namaStudio || "-",
    hargaTiket: jadwal?.hargaTiket || jadwal?.harga || jadwal?.price || 0,
    kursiTersedia:
      jadwal?.kursiTersedia ??
      jadwal?.jumlahKursiTersedia ??
      jadwal?.availableSeats ??
      jadwal?.stokKursi ??
      jadwal?.jumlahKursi ??
      "-",
  };
};

export const mapCustomer = (customer) => ({
  raw: customer,
  id: getEntityId(customer, "customerId"),
  nama: customer?.nama || customer?.name || "-",
  email: customer?.email || "-",
  noHp: customer?.noHp || customer?.phone || customer?.nomorHp || "-",
});

export const mapTransaksi = (transaksi) => {
  const customer = transaksi?.customer || transaksi?.customerResponse || null;
  const jadwal = transaksi?.jadwalTayang || transaksi?.jadwal || transaksi?.jadwalResponse || null;
  const mappedJadwal = mapJadwal(jadwal || {});

  return {
    raw: transaksi,
    id: getEntityId(transaksi, "transaksiId", "transactionId"),
    namaCustomer:
      transaksi?.namaCustomer ||
      transaksi?.customerName ||
      customer?.nama ||
      customer?.name ||
      "-",
    judulFilm:
      transaksi?.judulFilm ||
      transaksi?.filmTitle ||
      mappedJadwal.judulFilm ||
      "-",
    jadwalTayang:
      transaksi?.jadwalTayangText ||
      transaksi?.jadwal ||
      "",
    tanggalTayang:
      transaksi?.tanggalTayang || mappedJadwal.tanggalTayang || "",
    jamTayang: transaksi?.jamTayang || mappedJadwal.jamTayang || "",
    jumlahTiket: transaksi?.jumlahTiket || transaksi?.jumlah || 0,
    totalHarga:
      transaksi?.totalHarga ||
      transaksi?.total ||
      transaksi?.totalBayar ||
      transaksi?.grandTotal ||
      0,
    metodePembayaran: transaksi?.metodePembayaran || transaksi?.paymentMethod || "-",
    statusTransaksi: transaksi?.statusTransaksi || transaksi?.status || "-",
  };
};

export const mapTicket = (ticket) => {
  const customer = ticket?.customer || ticket?.customerResponse || ticket?.transaksi?.customer || null;
  const jadwal =
    ticket?.jadwalTayang ||
    ticket?.jadwal ||
    ticket?.transaksi?.jadwalTayang ||
    ticket?.transaksi?.jadwal ||
    null;
  const mappedJadwal = mapJadwal(jadwal || {});

  return {
    raw: ticket,
    id: getEntityId(ticket, "tiketId", "ticketId"),
    kodeTiket: ticket?.kodeTiket || ticket?.ticketCode || ticket?.kode || "-",
    namaCustomer:
      ticket?.namaCustomer ||
      customer?.nama ||
      customer?.name ||
      ticket?.transaksi?.customer?.nama ||
      "-",
    emailCustomer:
      ticket?.emailCustomer ||
      customer?.email ||
      ticket?.transaksi?.customer?.email ||
      "",
    judulFilm: ticket?.judulFilm || mappedJadwal.judulFilm || "-",
    tanggalTayang: ticket?.tanggalTayang || mappedJadwal.tanggalTayang || "",
    jamTayang: ticket?.jamTayang || mappedJadwal.jamTayang || "",
    studio: ticket?.studio || mappedJadwal.studio || "-",
    nomorKursi: ticket?.nomorKursi || ticket?.seatNumber || "-",
    statusTiket: ticket?.statusTiket || ticket?.status || "-",
  };
};
