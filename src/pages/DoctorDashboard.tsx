import React, { useState } from 'react'
import Container from '@/components/Container'

export default function DoctorDashboard() {
  const [activeMenuItem, setActiveMenuItem] = useState('Календарь событий')
  return (
    <div className="dashboard-page bg-gradient-to-b from-[#e7f5f8] via-white to-[#e7f5f8] pb-10">
      {/* Верхняя полоса с логотипом и профилем врача */}
      <section className="border-b border-white/8 bg-gradient-to-r from-[#02111d] via-[#052436] to-[#063549] py-4">
        <Container>
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md">
                <span className="text-lg font-bold text-[#019ea0]">MB</span>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-[0.16em] text-white">
                  <span className="text-[#4ad2ff]">MED</span>
                  <span className="text-[#ff874f]">BY</span>
                  <span className="text-[#4ad2ff]">CLICK</span>
                </div>
                <p className="mt-1 text-xs text-white/70">Цифровая связь. Человеческая забота</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-3xl bg-white/90 px-6 py-3 shadow-[0_14px_40px_-26px_rgba(0,0,0,0.35)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3fafc] text-sm font-semibold text-[#009ba0]">
                Др
              </div>
              <div className="space-y-0.5 text-right text-xs">
                <div className="font-semibold text-[#073040]">Чехов Антон Павлович</div>
                <div className="text-[11px] text-[#54727f]">Онколог, врач-куратор</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <div className="mt-5 grid gap-6 lg:grid-cols-[260px,1fr]">
          {/* Левое вертикальное меню врача */}
          <aside className="space-y-2">
            <DoctorMenuItem label="Календарь событий" isActive={activeMenuItem === 'Календарь событий'} onClick={() => setActiveMenuItem('Календарь событий')} />
            <DoctorMenuItem label="Загрузить документы" isActive={activeMenuItem === 'Загрузить документы'} onClick={() => setActiveMenuItem('Загрузить документы')} />
            <DoctorMenuItem label="Записи пациентов" isActive={activeMenuItem === 'Записи пациентов'} onClick={() => setActiveMenuItem('Записи пациентов')} />
            <DoctorMenuItem label="Сообщения" badge={1} isActive={activeMenuItem === 'Сообщения'} onClick={() => setActiveMenuItem('Сообщения')} />
            <DoctorMenuItem label="Медкарты пациентов" isActive={activeMenuItem === 'Медкарты пациентов'} onClick={() => setActiveMenuItem('Медкарты пациентов')} />
            <DoctorMenuItem label="Выписать рецепт" isActive={activeMenuItem === 'Выписать рецепт'} onClick={() => setActiveMenuItem('Выписать рецепт')} />
            <DoctorMenuItem label="Мероприятия" isActive={activeMenuItem === 'Мероприятия'} onClick={() => setActiveMenuItem('Мероприятия')} />
            <DoctorMenuItem label="Образование" isActive={activeMenuItem === 'Образование'} onClick={() => setActiveMenuItem('Образование')} />
            <DoctorMenuItem label="Фармакология" isActive={activeMenuItem === 'Фармакология'} onClick={() => setActiveMenuItem('Фармакология')} />
          </aside>

          {/* Правая область с календарем */}
          <div className="space-y-4">
            {/* Верхняя строка: мини-календари месяцев */}
            <div className="grid gap-4 md:grid-cols-[1.4fr,1fr] lg:grid-cols-[1.4fr,1fr]">
              <div>
                <h1 className="text-2xl font-semibold text-[#073040]">Январь</h1>
                <div className="text-lg text-[#073040]">2026</div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[10px] text-gray-700">
                <MiniMonth title="Декабрь" />
                <MiniMonth title="Февраль" />
              </div>
            </div>

            {/* Основной календарь месяца */}
            <div className="overflow-hidden rounded-xl bg-white shadow-md">
              <div className="grid grid-cols-7 border-b border-gray-200 bg-[#f5fafb] text-center text-[11px] font-semibold uppercase text-[#56737e]">
                <CalendarHeaderCell>Понедельник</CalendarHeaderCell>
                <CalendarHeaderCell>Вторник</CalendarHeaderCell>
                <CalendarHeaderCell>Среда</CalendarHeaderCell>
                <CalendarHeaderCell>Четверг</CalendarHeaderCell>
                <CalendarHeaderCell>Пятница</CalendarHeaderCell>
                <CalendarHeaderCell>Суббота</CalendarHeaderCell>
                <CalendarHeaderCell>Воскресенье</CalendarHeaderCell>
              </div>

              <div className="grid grid-cols-7 text-[11px]">
                {/* Недели января условно, без точного соответствия датам, главное — визуальная сетка */}
                {Array.from({ length: 6 }).map((_, rowIndex) => (
                  <React.Fragment key={rowIndex}>
                    {Array.from({ length: 7 }).map((_, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className="min-h-[70px] border-b border-r border-gray-200 px-1.5 py-1 align-top last:border-r-0"
                      >
                        <div className="text-[10px] text-gray-500">&nbsp;</div>
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Пример ряда событий в календаре, как цветные плашки */}
            <div className="mt-1 space-y-1 text-[11px] text-gray-600">
              <div className="inline-flex rounded-full bg-[#ff9d57] px-3 py-1 text-white shadow-sm">
                Толстой Л.Н. 9:00
              </div>
              <div className="inline-flex rounded-full bg-[#00b5b1] px-3 py-1 text-white shadow-sm">
                Конференция онкологов
              </div>
              <div className="inline-flex rounded-full bg-[#ff9d57] px-3 py-1 text-white shadow-sm">
                Онлайн-семинар
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

type DoctorMenuItemProps = {
  label: string
  badge?: number
  isActive?: boolean
  onClick?: () => void
}

function DoctorMenuItem({ label, badge = 0, isActive = false, onClick }: DoctorMenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12px] font-semibold shadow-sm transition ${
        isActive 
          ? 'bg-[#00b5b1] text-white' 
          : 'bg-white text-[#07485a] hover:bg-[#e0f2f6]'
      }`}
    >
      <span>{label}</span>
      {badge > 0 ? (
        <span className={`flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] ${
          isActive ? 'bg-white text-[#00b5b1]' : 'bg-[#f78b2f] text-white'
        }`}>
          {badge}
        </span>
      ) : null}
    </button>
  )
}

type MiniMonthProps = {
  title: string
}

function MiniMonth({ title }: MiniMonthProps) {
  return (
    <div className="rounded-xl bg-white p-2 shadow-sm">
      <div className="text-[10px] font-semibold text-[#07485a]">{title}</div>
      <div className="mt-1 h-10 rounded bg-[#f5fafb]" />
    </div>
  )
}

type CalendarHeaderCellProps = {
  children: React.ReactNode
}

function CalendarHeaderCell({ children }: CalendarHeaderCellProps) {
  return <div className="border-r border-gray-200 px-1.5 py-2 last:border-r-0">{children}</div>
}
