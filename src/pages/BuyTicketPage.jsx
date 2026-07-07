import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormInput from "../components/FormInput";
import Loading from "../components/Loading";
import { customerService, jadwalService, transaksiService } from "../api/services";
import { mapCustomer, mapJadwal, mapTransaksi, unwrapData, unwrapObject } from "../utils/dataMapper";
import { formatDate, formatRupiah, formatTime } from "../utils/formatters";
import { getStoredCustomer, saveLastTransaction, saveStoredCustomer } from "../utils/storage";
import { validateTicketForm } from "../utils/validators";

const defaultForm = {
  nama: "",
  email: "",
  noHp: "",
  jadwalTayangId: "",
  jumlahTiket: 1,
  nomorKursi: "",
  metodePembayaran: "",
};

function BuyTicketPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const jadwalIdFromUrl = searchParams.get("jadwalId") || "";

  const [jadwalList, setJadwalList] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedCustomer = getStoredCustomer();
    setForm((prev) => ({
      ...prev,
      nama: storedCustomer?.nama || "",
      email: storedCustomer?.email || "",
      noHp: storedCustomer?.noHp || "",
      jadwalTayangId: jadwalIdFromUrl,
    }));
  }, [jadwalIdFromUrl]);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        setLoadingData(true);
        setError("");
        const response = await jadwalService.getAll();
        setJadwalList(unwrapData(response).map(mapJadwal));
      } catch (err) {
        setError(err?.response?.data?.message || "Gagal memuat jadwal untuk pembelian tiket.");
      } finally {
        setLoadingData(false);
      }
    };

    fetchJadwal();
  }, []);

  const selectedJadwal = useMemo(() => {
    return jadwalList.find((jadwal) => String(jadwal.id) === String(form.jadwalTayangId));
  }, [jadwalList, form.jadwalTayangId]);

  const totalHarga = Number(selectedJadwal?.hargaTiket || 0) * Number(form.jumlahTiket || 0);

  const parseSeatNumbers = (value) => {
    return String(value || "")
      .split(",")
      .map((seat) => seat.trim())
      .filter(Boolean);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const ensureCustomer = async () => {
    const storedCustomer = getStoredCustomer();

    if (storedCustomer?.id) {
      return storedCustomer.id;
    }

    const response = await customerService.create({
      nama: form.nama.trim(),
      email: form.email.trim(),
      noHp: form.noHp.trim(),
    });

    const createdCustomer = mapCustomer(unwrapObject(response));
    saveStoredCustomer(createdCustomer);
    return createdCustomer.id;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateTicketForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const customerId = await ensureCustomer();

      const payload = {
        customerId: Number(customerId),
        jadwalTayangId: Number(form.jadwalTayangId),
        jumlahTiket: Number(form.jumlahTiket),
        nomorKursi: parseSeatNumbers(form.nomorKursi),
        metodePembayaran: form.metodePembayaran,
        statusTransaksi: "BERHASIL",
      };

      const response = await transaksiService.createPublicPurchase(payload);
      const createdTransaction = mapTransaksi(unwrapObject(response));

      const successPayload = {
        ...createdTransaction,
        namaCustomer: createdTransaction.namaCustomer !== "-" ? createdTransaction.namaCustomer : form.nama,
        judulFilm: createdTransaction.judulFilm !== "-" ? createdTransaction.judulFilm : selectedJadwal?.judulFilm,
        tanggalTayang: createdTransaction.tanggalTayang || selectedJadwal?.tanggalTayang,
        jamTayang: createdTransaction.jamTayang || selectedJadwal?.jamTayang,
        jumlahTiket: createdTransaction.jumlahTiket || Number(form.jumlahTiket),
        totalHarga: createdTransaction.totalHarga || totalHarga,
        metodePembayaran: createdTransaction.metodePembayaran !== "-" ? createdTransaction.metodePembayaran : form.metodePembayaran,
        statusTransaksi: createdTransaction.statusTransaksi !== "-" ? createdTransaction.statusTransaksi : "BERHASIL",
      };

      saveLastTransaction(successPayload);
      navigate("/transaksi-sukses", { state: successPayload });
    } catch (err) {
      setError(err?.response?.data?.message || "Gagal membuat transaksi pembelian tiket.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section container page-section">
      <div className="page-header">
        <p className="eyebrow">Beli Tiket</p>
        <h1>Pembelian Tiket Bioskop</h1>
        <p>Isi data customer, pilih jadwal tayang, dan lakukan transaksi tanpa login.</p>
      </div>

      {loadingData && <Loading text="Memuat jadwal tayang..." />}
      <Alert type="danger" message={error} />

      {!loadingData && (
        <div className="purchase-layout">
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-section-title">
              <h2>Data Customer</h2>
              <p>Jika belum ada customerId, frontend akan membuat customer dulu.</p>
            </div>

            <div className="two-column">
              <FormInput
                id="nama"
                name="nama"
                label="Nama customer"
                type="text"
                placeholder="Nama lengkap"
                value={form.nama}
                onChange={handleChange}
              />
              <FormInput
                id="email"
                name="email"
                label="Email"
                type="email"
                placeholder="customer@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <FormInput
              id="noHp"
              name="noHp"
              label="Nomor HP"
              type="text"
              placeholder="08xxxxxxxxxx"
              value={form.noHp}
              onChange={handleChange}
            />

            <div className="form-section-title with-gap">
              <h2>Detail Tiket</h2>
              <p>Pilih jadwal dan masukkan jumlah tiket.</p>
            </div>

            <div className="form-group">
              <label htmlFor="jadwalTayangId">Jadwal tayang</label>
              <select
                id="jadwalTayangId"
                name="jadwalTayangId"
                value={form.jadwalTayangId}
                onChange={handleChange}
              >
                <option value="">Pilih jadwal</option>
                {jadwalList.map((jadwal) => (
                  <option key={jadwal.id} value={jadwal.id}>
                    {jadwal.judulFilm} - {formatDate(jadwal.tanggalTayang)} {formatTime(jadwal.jamTayang)} - Studio {jadwal.studio}
                  </option>
                ))}
              </select>
            </div>

            <div className="two-column">
              <FormInput
                id="jumlahTiket"
                name="jumlahTiket"
                label="Jumlah tiket"
                type="number"
                min="1"
                value={form.jumlahTiket}
                onChange={handleChange}
              />
              <FormInput
                id="nomorKursi"
                name="nomorKursi"
                label="Nomor kursi"
                type="text"
                placeholder="Contoh: A1, A2"
                value={form.nomorKursi}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="metodePembayaran">Metode pembayaran</label>
              <select
                id="metodePembayaran"
                name="metodePembayaran"
                value={form.metodePembayaran}
                onChange={handleChange}
              >
                <option value="">Pilih metode pembayaran</option>
                <option value="CASH">CASH</option>
                <option value="QRIS">QRIS</option>
                <option value="DEBIT">DEBIT</option>
              </select>
            </div>

            <Button type="submit" disabled={submitting} className="full-width large-btn">
              {submitting ? "Memproses transaksi..." : "Bayar & Beli Tiket"}
            </Button>
          </form>

          <aside className="summary-card">
            <p className="eyebrow">Estimasi Total</p>
            <h2>{formatRupiah(totalHarga)}</h2>

            {selectedJadwal ? (
              <div className="summary-details">
                <div>
                  <span>Film</span>
                  <strong>{selectedJadwal.judulFilm}</strong>
                </div>
                <div>
                  <span>Jadwal</span>
                  <strong>{formatDate(selectedJadwal.tanggalTayang)} · {formatTime(selectedJadwal.jamTayang)}</strong>
                </div>
                <div>
                  <span>Studio</span>
                  <strong>{selectedJadwal.studio}</strong>
                </div>
                <div>
                  <span>Harga / tiket</span>
                  <strong>{formatRupiah(selectedJadwal.hargaTiket)}</strong>
                </div>
                <div>
                  <span>Jumlah tiket</span>
                  <strong>{form.jumlahTiket}</strong>
                </div>
              </div>
            ) : (
              <p className="muted">Pilih jadwal tayang untuk melihat estimasi harga.</p>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}

export default BuyTicketPage;
