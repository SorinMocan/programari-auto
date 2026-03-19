import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './i18n';
import './index.css';
import Navbar from './components/Navbar';
import GarageList from './pages/GarageList';
import BookingPage from './pages/BookingPage';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<GarageList />} />
        <Route path="/booking/:garageId" element={<BookingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
