// Страница «Врачи и клиники» (онкология) с поиском и фильтрами
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Container from '@/components/Container'
import { doctorProfiles, localizationOptions, methodOptions } from '@/data/doctors'

const ALL_VALUE = 'Все'

export default function Doctors() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [locationFilter, setLocationFilter] = useState<string>(ALL_VALUE)
  const [methodFilter, setMethodFilter] = useState<string>(ALL_VALUE)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  // Фильтрация врачей по ключевым словам и тегам
  const filteredDoctors = useMemo(() => {
    return doctorProfiles.filter((doctor) => {
      const matchesQuery = query.trim()
        ? [
            doctor.fullName,
            doctor.specialization,
            doctor.clinic,
            doctor.description,
            ...doctor.locationTags,
            ...doctor.methodTags,
          ]
            .join(' ')
            .toLowerCase()
            .includes(query.trim().toLowerCase())
        : true

      const matchesLocation =
        locationFilter === ALL_VALUE || doctor.locationTags.includes(locationFilter)

      const matchesMethod = methodFilter === ALL_VALUE || doctor.methodTags.includes(methodFilter)

      return matchesQuery && matchesLocation && matchesMethod
    })
  }, [query, locationFilter, methodFilter])

  const handleAppointmentClick = () => {
    // Проверяем, залогинен ли пользователь
    const isLoggedIn = sessionStorage.getItem('isLoggedIn')
    if (isLoggedIn === 'true') {
      // Если залогинен, переходим сразу в личный кабинет
      navigate('/lk/patient')
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }, 100)
    } else {
      // Если не залогинен, переходим на страницу входа
      navigate('/login')
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }, 100)
    }
  }

  return (
    <>
      {/* Продленный фон шапки для первых двух блоков */}
      <div className="bg-gradient-to-r from-[#02111d] via-[#052436] to-[#063549] text-white">
        {/* Блок 1: Поиск */}
        <div className="px-6 py-2">
          <Container variant="wide">
            <form
              className="grid gap-2 sm:grid-cols-[4fr_1fr] sm:items-center"
              onSubmit={(event) => event.preventDefault()}
            >
              <label htmlFor="doctor-search" className="search-label-text text-sm font-medium text-[#d7edf9]/90 sm:col-span-2">
                Поиск специалиста, услуги или программы
              </label>
              <input
                id="doctor-search"
                name="doctor-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Например: дистанционный мониторинг"
                className="h-10 w-full rounded-full border border-white/20 bg-white/10 px-4 text-sm text-[#e2f5ff] placeholder:text-[#5a7c93] focus:border-[#40c3ee] focus:outline-none focus:ring-2 focus:ring-[#40c3ee]"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-full bg-[#020f19] text-sm font-bold text-[#dbefff] shadow-[0_14px_40px_-26px_rgba(0,0,0,0.9)] transition hover:bg-[#021725]"
              >
                <span className="find-text">Найти</span>
              </button>
            </form>
          </Container>
        </div>

        {/* Блок 2: Фильтры */}
        <div className="px-6 pb-2">
          <Container variant="wide">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              <label className="grid gap-1 text-sm">
                <span className="text-white/90">Локализация (система организма)</span>
                <select
                  value={locationFilter}
                  onChange={(event) => setLocationFilter(event.target.value)}
                  className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-white focus:border-[#40c3ee] focus:outline-none focus:ring-2 focus:ring-[#40c3ee]"
                >
                  <option value={ALL_VALUE} className="text-gray-900">Все направления</option>
                  {localizationOptions.map((option) => (
                    <option key={option} value={option} className="text-gray-900">
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-1 text-sm">
                <span className="text-white/90">Методы лечения</span>
                <select
                  value={methodFilter}
                  onChange={(event) => setMethodFilter(event.target.value)}
                  className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-white focus:border-[#40c3ee] focus:outline-none focus:ring-2 focus:ring-[#40c3ee]"
                >
                  <option value={ALL_VALUE} className="text-gray-900">Все методы</option>
                  {methodOptions.map((option) => (
                    <option key={option} value={option} className="text-gray-900">
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <div className="self-end text-base text-white/70">
                Найдено специалистов: <span className="font-semibold text-[#40c3ee] bg-gray-600 text-white px-2 py-1 rounded-full">{filteredDoctors.length}</span>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Секция с возможностями телемедицины */}
      <section className="py-4">
        <Container variant="wide">
          {/* Заголовок блока */}
          <div className="text-center mb-4">
            <h2 className="text-2xl font-semibold text-[#035d72]">Возможности телемедицины в онкологии</h2>
          </div>

          {/* Блок возможностей телемедицины в онкологии */}
          <div 
            className="rounded-3xl border border-brand/40 overflow-hidden relative bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: 'url(/baneronc1.png)',
              height: '300px'
            }}
          >
          </div>

          {/* Заголовок MedGlobalDB */}
          <div className="text-center mt-4">
            <h2 className="text-2xl font-semibold">
              <span className="text-[#035d72]">Med</span>
              <span className="text-[#ff874f]">GlobalDB</span>
              <span className="text-[#035d72]">. Онкология</span>
            </h2>
          </div>
        </Container>
      </section>

      {/* Секция с затемнением и карточками врачей */}
      <section className="bg-gray-200 py-4">
        <Container variant="wide">
          {/* Карточки врачей */}
          <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor, index) => {
                const cardNumber = index + 1;
                const hasCardImage = cardNumber <= 10; // Проверяем есть ли файл для этой карточки
                
                return (
                  <article key={doctor.id} className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm min-h-[450px] relative overflow-hidden">
                    {hasCardImage && (
                      <div 
                        className={`absolute inset-0 bg-contain bg-no-repeat ${index === 0 ? 'bg-center' : 'bg-[center_top_20%]'}`}
                        style={{ backgroundImage: `url(/carddoctor${cardNumber}.png)` }}
                      ></div>
                    )}
                    <div className="mt-auto">
                      <button
                        onClick={handleAppointmentClick}
                        className="relative z-10 inline-flex w-max items-center gap-1 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-full border border-teal-600 px-3 py-1.5 transition-colors"
                      >
                        Записаться на приём
                        <span aria-hidden="true" className="text-xs">{'>'}</span>
                      </button>
                    </div>
                  </article>
                );
              })
            ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center text-sm text-gray-600">
              По выбранным фильтрам ничего не найдено. Попробуйте изменить критерии или
              напишите координатору в разделе «Контакты».
            </div>
          )}
        </div>
      </Container>
    </section>
    </>
  )
}
