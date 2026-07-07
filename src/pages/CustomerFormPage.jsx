import { useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormInput from "../components/FormInput";
import { customerService } from "../api/services";
import { mapCustomer, unwrapObject } from "../utils/dataMapper";
import { saveStoredCustomer } from "../utils/storage";
import { validateCustomerForm } from "../utils/validators";

function CustomerFormPage() {
  const [form, setForm] = useState({ nama: "", email: "", noHp: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateCustomerForm(form);
    if (validationError) {
      setError(validationError);
      setSuccess("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await customerService.create({
        nama: form.nama.trim(),
        email: form.email.trim(),
        noHp: form.noHp.trim(),
      });

      const customer = mapCustomer(unwrapObject(response));
      saveStoredCustomer(customer);
      setSuccess(`Data customer berhasil dibuat. Customer ID: ${customer.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Gagal membuat data customer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section container page-section narrow-page">
      <div className="page-header center-text">
        <p className="eyebrow">Customer</p>
        <h1>Buat Data Customer</h1>
        <p>Data ini akan disimpan di localStorage agar bisa digunakan saat pembelian tiket.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <Alert type="danger" message={error} />
        <Alert type="success" message={success} />

        <FormInput
          id="nama"
          name="nama"
          label="Nama"
          type="text"
          placeholder="Masukkan nama customer"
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
        <FormInput
          id="noHp"
          name="noHp"
          label="Nomor HP"
          type="text"
          placeholder="08xxxxxxxxxx"
          value={form.noHp}
          onChange={handleChange}
        />

        <Button type="submit" disabled={loading} className="full-width">
          {loading ? "Menyimpan..." : "Simpan Customer"}
        </Button>
      </form>
    </section>
  );
}

export default CustomerFormPage;
