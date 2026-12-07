import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SchoolDataProvider } from './context/SchoolDataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import StaffPage from './pages/StaffPage';
import AchievementsPage from './pages/AchievementsPage';
import UnitPage from './pages/UnitPage';
import PpdbPage from './pages/PpdbPage';
import NewsPage from './pages/NewsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import GradesPage from './pages/GradesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SchoolDataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-slate-800">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="/profil/guru-staff" element={<StaffPage />} />
              <Route path="/program" element={<UnitPage />} />
              <Route path="/prestasi" element={<AchievementsPage />} />
              <Route path="/jenjang/:unitId" element={<Navigate to="/program" replace />} />
              <Route path="/spmb" element={<PpdbPage />} />
              <Route path="/ppdb" element={<Navigate to="/spmb" replace />} />
              <Route path="/galeri" element={<GalleryPage />} />
              <Route path="/berita" element={<NewsPage />} />
              <Route path="/kontak" element={<ContactPage />} />
              <Route path="/nilai" element={<GradesPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppFloating />
        </div>
      </BrowserRouter>
    </SchoolDataProvider>
  );
}
