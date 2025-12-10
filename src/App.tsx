// Главный компонент приложения
// Здесь описываются маршруты страниц и общие обертки (хедер/футер)
// Маршруты приложения. Простая структура без вложенных layout'ов.
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import ClinicalTrials from './pages/ClinicalTrials'
import Contact from './pages/Contact'
import Register from './pages/Register'
import Login from './pages/Login'
import PatientDashboard from './pages/PatientDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  const isDashboard = location.pathname.startsWith('/lk')

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Хедер - навигация по сайту (скрываем в личном кабинете) */}
      {!isDashboard && <Header />}

      {/* Основной контент, растягивается, чтобы футер был внизу */}
      <main className="flex-1">
        <Routes>
          {/* Страницы сайта. При необходимости добавляйте новые */}
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/trials" element={<ClinicalTrials />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/lk/patient" element={<PatientDashboard />} />
          <Route path="/lk/doctor" element={<DoctorDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Футер с копирайтом и нужными ссылками */}
      <Footer />
    </div>
  )
}
