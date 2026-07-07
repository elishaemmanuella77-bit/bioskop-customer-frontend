# bioskop-customer-frontend

Frontend React + Vite untuk customer bioskop.

## Teknologi

- React
- Vite
- React Router DOM
- Axios
- Plain CSS
- Responsive layout
- Tanpa JWT
- Tanpa RBAC
- Tanpa login/register

## Cara menjalankan

```bash
npm install
npm run dev
```

Default frontend berjalan di:

```text
http://localhost:3000
```

Backend Spring Boot:

```text
http://localhost:8080
```

Environment variable:

```env
VITE_API_BASE_URL=http://localhost:8080
```

## Route

- `/` Home Page
- `/films` Daftar film
- `/jadwal` Daftar jadwal tayang
- `/customer-form` Form data customer
- `/beli-tiket` Form pembelian tiket
- `/transaksi-sukses` Halaman sukses transaksi
- `/my-ticket` Cari tiket
- `*` Not Found

## Catatan API

Project ini tidak memakai mock data. Semua data diambil dari backend Spring Boot melalui Axios.

Endpoint yang digunakan:

- `GET /api/films`
- `GET /api/films/{id}`
- `GET /api/jadwal`
- `GET /api/jadwal/{id}`
- `POST /api/customers`
- `GET /api/customers`
- `GET /api/customers/{id}`
- `POST /api/transaksi`
- `GET /api/transaksi/{id}`
- `GET /api/tiket`
- `GET /api/tiket/{id}`
