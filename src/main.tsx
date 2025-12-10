// Точка входа в приложение
// Здесь мы подключаем React, роутер и глобальные стили Tailwind
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  // StrictMode помогает поймать потенциальные проблемы в разработке
  <React.StrictMode>
    {/* BrowserRouter отвечает за маршрутизацию (переходы между страницами) */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
