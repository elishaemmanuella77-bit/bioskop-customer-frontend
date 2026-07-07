import { Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import HomePage from "../pages/HomePage";
import FilmsPage from "../pages/FilmsPage";
import JadwalPage from "../pages/JadwalPage";
import CustomerFormPage from "../pages/CustomerFormPage";
import BuyTicketPage from "../pages/BuyTicketPage";
import TransactionSuccessPage from "../pages/TransactionSuccessPage";
import MyTicketPage from "../pages/MyTicketPage";
import NotFoundPage from "../pages/NotFoundPage";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/jadwal" element={<JadwalPage />} />
        <Route path="/customer-form" element={<CustomerFormPage />} />
        <Route path="/beli-tiket" element={<BuyTicketPage />} />
        <Route path="/transaksi-sukses" element={<TransactionSuccessPage />} />
        <Route path="/my-ticket" element={<MyTicketPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
