export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
};

export const validateCustomerForm = ({ nama, email, noHp }) => {
  if (!String(nama || "").trim()) return "Nama customer tidak boleh kosong.";
  if (!isValidEmail(email)) return "Email harus menggunakan format yang valid.";
  if (!String(noHp || "").trim()) return "Nomor HP tidak boleh kosong.";
  return "";
};

export const validateTicketForm = (form) => {
  const customerError = validateCustomerForm(form);
  if (customerError) return customerError;
  if (!form.jadwalTayangId) return "Jadwal tayang harus dipilih.";
  if (Number(form.jumlahTiket) < 1) return "Jumlah tiket minimal 1.";
  if (!String(form.nomorKursi || "").trim()) return "Nomor kursi tidak boleh kosong.";
  if (!form.metodePembayaran) return "Metode pembayaran harus dipilih.";
  return "";
};
