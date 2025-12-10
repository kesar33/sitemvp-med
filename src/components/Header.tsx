// Шапка содержит два уровня меню:
// 1. Горизонтальное второстепенное меню (фальш-ссылки из плана)
// 2. Кнопка "Меню" открывает вертикальное основное меню
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { mainMenuItems, secondaryLinks } from '@/data/navigation'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const menuElement = document.getElementById('main-menu')
      const menuButton = event.target as Element
      
      if (isMenuOpen && menuElement && !menuElement.contains(menuButton) && !menuButton.closest('button')) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  const handleDashboardClick = () => {
    // Проверяем, залогинен ли пользователь
    const isLoggedIn = sessionStorage.getItem('isLoggedIn')
    if (isLoggedIn === 'true') {
      // Если залогинен, переходим сразу в личный кабинет
      const userRole = sessionStorage.getItem('userRole')
      navigate(userRole === 'doctor' ? '/lk/doctor' : '/lk/patient')
    } else {
      // Если не залогинен, переходим на страницу входа
      navigate('/login')
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#02111d] via-[#052436] to-[#063549] text-white">
      <div>
        <div className="mx-auto flex max-w-7xl px-4 pb-3">
          <div className="flex h-12 w-full items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="main-menu"
              className="inline-flex items-center gap-4 translate-y-1"
            >
              <img src="/logo-medbyclick.png" alt="MedByClick" className="h-14 w-14 object-contain" />
              <span className="text-2xl font-medium uppercase tracking-[0.20em] text-white">
                <span className="text-[#4ad2ff]">MED</span>
                <span className="text-[#ff874f]">BY</span>
                <span className="text-[#4ad2ff]">CLICK</span>
              </span>
            </button>
          </div>
        </div>

        <div className="bg-[#011420]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3">
            <nav className="flex flex-1 items-center gap-8 text-sm font-medium text-[#40c3ee]">
              {secondaryLinks.map((item) => (
                <a key={item.label} href={item.href} className="header-nav-text transition hover:text-white" title={"Раздел " + item.label}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-controls="main-menu"
                className="inline-flex items-center justify-center rounded-full border border-[#33b5e4] px-4 py-[4px] text-[16px] font-semibold uppercase tracking-[0.16em] text-[#33b5e4] transition hover:bg-[#33b5e4]/10"
              >
                <div className="flex items-center ml-2">
                  <span className="header-button-text">Меню</span>
                  <div className="flex flex-col justify-center ml-2 gap-1">
                    <span className="w-3 h-1 bg-current rounded-full"></span>
                    <span className="w-3 h-1 bg-current rounded-full"></span>
                    <span className="w-3 h-1 bg-current rounded-full"></span>
                  </div>
                </div>
              </button>

              <button
                onClick={handleDashboardClick}
                className="inline-flex items-center justify-center rounded-full border border-[#33b5e4] px-4 py-[4px] text-[16px] font-semibold uppercase tracking-[0.16em] text-[#33b5e4] transition hover:bg-[#33b5e4]/10"
              >
                <span className="header-button-text">Личный кабинет</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div id="main-menu" className="absolute left-0 right-0 top-full border-t border-white/10 bg-[#041c2e]/95 py-8">
          <div className="mx-auto grid max-w-7xl gap-3 px-4 sm:grid-cols-2 lg:grid-cols-4">
            {mainMenuItems.map((item) => (
              <div
                key={item.label}
                className="group relative z-10 rounded-2xl p-[2px] text-left transition hover:bg-white/12 before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-orange-500 before:to-cyan-400 before:-z-10"
              >
                {item.comingSoon ? (
                  item.label === 'Events' ? (
                    <Link
                      to={item.href}
                      className="relative z-10 rounded-2xl bg-[#041c2e]/95 p-2.5 hover:bg-white/5 transition flex flex-col justify-center block h-full hover:shadow-2xl hover:shadow-orange-400/50 hover:shadow-cyan-400/50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-cyan-300 ml-2">{item.label}</h3>
                        <span className="rounded-full bg-white/12 px-2 py-0.5 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
                          скоро
                        </span>
                      </div>
                      <p className="mt-2 ml-2 text-sm text-white/70">{item.description}</p>
                    </Link>
                  ) : item.label === 'Тарифы' ? (
                    <Link
                      to={item.href}
                      className="relative z-10 rounded-2xl bg-[#041c2e]/95 p-2.5 hover:bg-white/5 transition flex flex-col justify-center block h-full hover:shadow-2xl hover:shadow-orange-400/50 hover:shadow-cyan-400/50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-cyan-300 ml-2">{item.label}</h3>
                        <span className="rounded-full bg-white/12 px-2 py-0.5 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
                          скоро
                        </span>
                      </div>
                      <p className="mt-2 ml-2 text-sm text-white/70">{item.description}</p>
                    </Link>
                  ) : (
                    <Link
                      to={item.href}
                      className="relative z-10 rounded-2xl bg-[#041c2e]/95 p-2 hover:bg-white/5 transition flex flex-col justify-center block hover:shadow-2xl hover:shadow-orange-400/50 hover:shadow-cyan-400/50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-cyan-300 ml-2">{item.label}</h3>
                        <span className="rounded-full bg-white/12 px-2 py-0.5 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
                          скоро
                        </span>
                      </div>
                      <p className="mt-2 ml-2 text-sm text-white/70">{item.description}</p>
                    </Link>
                  )
                ) : (
                  item.label === 'Аптека' ? (
                    <Link
                      to={item.href}
                      className="relative z-10 rounded-2xl bg-[#041c2e]/95 p-2.5 transition flex flex-col justify-center block h-full hover:shadow-2xl hover:shadow-orange-400/50 hover:shadow-cyan-400/50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-cyan-300 ml-2">{item.label}</h3>
                      </div>
                      <p className="mt-2 ml-2 text-sm text-white/70">{item.description}</p>
                    </Link>
                  ) : item.label === 'Тарифы' ? (
                    <Link
                      to={item.href}
                      className="relative z-10 rounded-2xl bg-[#041c2e]/95 p-2.5 transition flex flex-col justify-center block h-full hover:shadow-2xl hover:shadow-orange-400/50 hover:shadow-cyan-400/50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-cyan-300 ml-2">{item.label}</h3>
                      </div>
                      <p className="mt-2 ml-2 text-sm text-white/70">{item.description}</p>
                    </Link>
                  ) : (
                    <Link
                      to={item.href}
                      className="relative z-10 rounded-2xl bg-[#041c2e]/95 p-2 transition flex flex-col justify-center block hover:shadow-2xl hover:shadow-orange-400/50 hover:shadow-cyan-400/50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-cyan-300 ml-2">{item.label}</h3>
                      </div>
                      <p className="mt-2 ml-2 text-sm text-white/70">{item.description}</p>
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
