// Главная «Телемедицина для пациентов». Собираем блоки по плану.
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Container from '@/components/Container'

type NavigateFn = (target: string) => void

const sliderContent = [
  {
    id: 'presentation',
    title: 'Международная телемедицина.\nЗдоровье без границ и виз.',
    description:
      'Доступность. Эффективность. Оперативность. Диагностика. Лечение. Мониторинг.',
    highlights: [
      'Связываем с профильным врачом в течение 24 часов',
      'Куратор сопровождает от заявки до выписки',
      'Доступ к клиникам Израиля, Германии и Швейцарии',
    ],
    ctaLabel: 'Оставить заявку',
    target: '/register',
  },
  {
    id: 'experts',
    title: 'Команда международных экспертов',
    description:
      'Врачи мирового уровня, проверенные клиники и персонализированные протоколы лечения.',
    highlights: [
      'Публикуем кейсы и отзывы пациентов',
      'Показываем профиль каждого специалиста с опытом и методиками',
      'Предлагаем бесплатные и платные программы наблюдения',
    ],
    ctaLabel: 'Перейти к врачам',
    target: '/doctors',
  },
  {
    id: 'sections',
    title: 'Все сервисы MedByClick на одной платформе',
    description:
      'Телемедицина, диагностика, фарм-доступ, реабилитация и образовательные программы.',
    highlights: [
      'Подбор программ лечения с учётом страны и бюджета',
      'Прямые каналы связи с координатором и врачом',
      'Цифровые инструменты для мониторинга состояния пациента',
    ],
    ctaLabel: 'Открыть разделы',
    target: '#main-menu',
  },
  {
    id: 'partners',
    title: 'Специальные программы и партнёрства',
    description:
      'Страховые компании, фарм-партнёры и банки предлагают эксклюзивные условия для пациентов MedByClick.',
    highlights: [
      'Пакеты страхования с телемедициной и срочным выездом врача',
      'Скидки на препараты и сервисы логистики',
      'Корпоративные программы для компаний и НКО',
    ],
    ctaLabel: 'Связаться с нами',
    target: '/contact',
  },
] as const

const screen5Banners = [
  {
    id: 'personal-management',
    title: 'Баннер. «Персональное медицинское управление»',
    description:
      'Баннер с текстово-графическим материалом о программе персонального медицинского управления. Сейчас делаем болванку — переход не делаем.',
  },
  {
    id: 'diagnostics',
    title: 'Баннер. «Диагностические исследования»',
    description:
      'Баннер с текстово-графическим материалом о диагностических тестах. Сейчас делаем болванку — переход не делаем.',
  },
] as const

const screen5FooterNotes = [
  'Дублируем основное и второстепенное меню — будут активные ссылки',
  'Контактные данные',
  'Реквизиты и лицензии',
] as const

const clinicsIsrael = [
  {
    title: 'Медицинский центр им. Хаима Шибы',
    subtitle: 'Одно из ведущих медицинских учреждений на Ближнем Востоке',
  },
  {
    title: 'Клиника «Хадасса»',
    subtitle: 'Многопрофильный университетский медицинский центр',
  },
  {
    title: 'Медицинский центр Шамир (Асаф ха-Рофе)',
    subtitle: 'Государственная многопрофильная клиника',
  },
  {
    title: 'Медицинский центр имени Эдит Вольфсон',
    subtitle: 'Многопрофильная государственная больница',
  },
  {
    title: 'Медицинский центр им. Сураски (Ихилов)',
    subtitle: 'Крупнейшая государственная больница Израиля',
  },
  {
    title: 'Детская больница «Шнайдер»',
    subtitle: 'Крупнейшая универсальная детская больница Израиля',
  },
  {
    title: 'Клиника Бейлинсон',
    subtitle: 'Многопрофильная больница, входящая в состав медицинского центра имени Ицхака Рабина',
  },
  {
    title: 'Медицинский центр им. Меир',
    subtitle: 'Крупнейший медицинский центр',
  },
  {
    title: 'Реабилитационный центр «Левинштейн»',
    subtitle: 'Передовой центр реабилитации для детей и взрослых',
  },
  {
    title: 'Герцлия медикал центр',
    subtitle: 'Частная клиника с широким спектром медицинских услуг',
  },
  {
    title: 'Шаарей Цедек',
    subtitle: 'Ведущий многопрофильный центр в Иерусалиме',
  },
] as const

const doctorSpecialties = [
  {
    letter: 'А',
    items: ['Аллергологи', 'Андрологи', 'Анестезиологи', 'Абдоминальные хирурги', 'Ангиохирурги'],
  },
  {
    letter: 'В',
    items: ['Венерологи', 'Врачи ЛДК'],
  },
  {
    letter: 'Г',
    items: ['Гастроэнтерологи', 'Гинекологи', 'Гематологи', 'Гепатологи', 'Генетики'],
  },
  {
    letter: 'Д',
    items: ['Дерматологи', 'Диетологи', 'Дефектологи'],
  },
  {
    letter: 'И',
    items: ['Иммунологи', 'Инфекционисты'],
  },
  {
    letter: 'К',
    items: ['Кардиологи', 'Косметологи'],
  },
  {
    letter: 'Л',
    items: ['Логопеды', 'ЛОРы'],
  },
  {
    letter: 'М',
    items: ['Маммологи'],
  },
  {
    letter: 'Н',
    items: ['Наркологи', 'Неврологи', 'Нейрохирурги'],
  },
  {
    letter: 'О',
    items: ['Окулисты', 'Онкологи', 'Онкогематологи', 'Онкологи-маммологи', 'Онкопроктологи', 'Онкоурологи'],
  },
  {
    letter: 'П',
    items: ['Паразитологи', 'Педиатры', 'Пластические хирурги', 'Подологи', 'Проктологи', 'Психиатры', 'Психологи'],
  },
  {
    letter: 'Р',
    items: ['Радиологи', 'Реабилитологи', 'Реаниматологи', 'Ревматологи', 'Рентгенологи', 'Репродуктологи'],
  },
  {
    letter: 'С',
    items: ['Сексологи', 'Сомнологи', 'Сосудистые хирурги', 'Стоматологи', 'Сурдологи'],
  },
  {
    letter: 'Т',
    items: ['Терапевты', 'Травматологи'],
  },
  {
    letter: 'У',
    items: ['Урологи'],
  },
  {
    letter: 'Ф',
    items: ['Физиотерапевты', 'Флебологи', 'Фониатры', 'Фтизиатры'],
  },
  {
    letter: 'Х',
    items: ['Химиотерапевты', 'Хирурги'],
  },
  {
    letter: 'Ц',
    items: ['Цефалологи'],
  },
  {
    letter: 'Э',
    items: ['Эмбриологи', 'Эндокринологи', 'Эпилептологи'],
  },
] as const

const searchHints = [
  'Онколог',
  'Химиотерапия',
  'Лучевая терапия',
  'Дистанционный мониторинг',
  'Персональный координатор',
  'Второе мнение',
  'CAR-T терапия',
  'ПЭТ/КТ',
] as const

const heroBulletPoints = [
  'Глобальный доступ к передовой медицине у вас дома.',
  'Консультации лучших мировых специалистов.',
  'Доступ к передовым методам лечения.',
  'Онлайн-мониторинг здоровья.',
  'Экспертное лечение за рубежом.',
  'Персональное медицинское управление.',
] as const

const infoBanners = [
  {
    id: 'management',
    title: 'Персональное медицинское управление',
    text: 'Индивидуальные программы медицинского сопровождения врачами мирового уровня.',
    ctaLabel: 'Подобрать программу',
    target: '/register',
  },
  {
    id: 'monitoring',
    title: 'Онлайн-мониторинг здоровья',
    text: 'Инновационные устройства, передача данных, анализ и обратная связь.',
    ctaLabel: 'Подключить мониторинг',
    target: '/register?role=patient',
  },
  {
    id: 'pharma',
    title: 'Международный фармдоступ',
    text: 'Современные лекарственные препараты для пациентов по всему миру.',
    ctaLabel: 'Узнать о доставке',
    target: '#contact',
  },
] as const

const imageHighlights = [
  'Профессиональная команда кураторов устраняет языковой барьер и помогает согласовать план лечения.',
  'Телемедицина позволяет получить второе мнение и рекомендации от ведущих клиник без перелётов.',
  'Мы остаёмся на связи после консультации: контролируем выполнение назначений и поддерживаем пациента.',
] as const

const miniOfferSlides = [
  {
    id: 'top-doctor',
    title: 'Консультации топ-врача',
    description: 'Запросите прямое подключение к эксперту мирового уровня и получите персональный план лечения.',
    ctaLabel: 'Записаться',
    target: '/register?role=patient',
  },
  {
    id: 'clinic-partner',
    title: 'Партнёрство с ведущей клиникой',
    description: 'Спецусловия и приоритетные окна для пациентов MedByClick в Израиле, Германии и Швейцарии.',
    ctaLabel: 'Открыть программу',
    target: '/doctors',
  },
  {
    id: 'insurance',
    title: 'Страховые продукты с телемедициной',
    description: 'Полисы с расширенным телемедицинским пакетом, круглосуточной линией и покрытием выездов врача.',
    ctaLabel: 'Получить предложение',
    target: '/contact',
  },
] as const

// Хелпер: навигация по якорю или маршруту
function useNavigationHelper() {
  const navigate = useNavigate()

  return (target: string) => {
    if (!target) return
    if (target.startsWith('/')) {
      navigate(target)
      return
    }
    if (target.startsWith('http')) {
      window.open(target, '_blank')
      return
    }

    const selector = target.startsWith('#') ? target : `#${target}`
    const element = typeof window !== 'undefined' ? document.querySelector(selector) : null
    if (element instanceof HTMLElement) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

// Простой автослайдер без сторонних библиотек
function PromoSlider({ onNavigate }: { onNavigate: NavigateFn }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % sliderContent.length)
    }, 20000)
    return () => window.clearInterval(timer)
  }, [])

  const active = sliderContent[index]

  const prevSlide = () => setIndex((prev) => (prev - 1 + sliderContent.length) % sliderContent.length)
  const nextSlide = () => setIndex((prev) => (prev + 1) % sliderContent.length)

  const slideBackgrounds = [
    "url('/fonslide1.png')",
    "url('/fonslide2.png')",
    "url('/fonslide3.png')",
    "url('/fonslide4.png')"
  ]

  return (
    <div 
      className="relative rounded-lg bg-gradient-to-br from-white via-white to-brand/5 p-8 pb-12 shadow-lg border-2 border-gray-400 sm:p-10 sm:pb-14"
      style={{
        backgroundImage: slideBackgrounds[index],
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Заголовок над всем слайдером для первого слайда */}
      {index === 0 && (
        <div className="px-1 mb-1 -mt-8">
          <h2 className="text-3xl font-bold">
            <span className="text-[#035d72]">Med</span>
            <span style={{color: '#f05b24'}}>Connect</span>
          </h2>
          <p className="text-lg text-gray-900 mt-1 font-medium">Телемедицина. Экосистема цифрового здравоохранения.</p>
          <p className="text-lg text-gray-900 font-medium">Единая точка доступа к глобальным медицинским услугам.</p>
        </div>
      )}
      
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-wide text-brand">
          <div className="ml-auto flex items-center gap-1 text-gray-400">
            <span>{index + 1}</span>
            <span className="text-gray-300">/</span>
            <span>{sliderContent.length}</span>
          </div>
        </div>
        <div className={`flex flex-col justify-between space-y-3 md:space-y-4 ${index === 0 ? 'min-h-[200px] md:min-h-[220px]' : 'min-h-[270px] md:min-h-[290px]'}`}>
          {index === 0 ? (
            <>
              {/* Блоки внутри первого слайда */}
              <div className="flex-1 grid gap-3 sm:grid-cols-2 px-1 mt-4">
                {/* Первый квадрат */}
                <div 
                  className="relative h-full rounded-2xl overflow-hidden border-2 border-gray-300"
                  style={{
                    backgroundImage: "url('/slidelowleft.png')",
                    backgroundSize: '85%',
                    backgroundPosition: 'center top',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#f9fafb'
                  }}
                />
                
                {/* Второй квадрат */}
                <div 
                  className="relative h-full rounded-2xl overflow-hidden border-2 border-gray-300"
                  style={{
                    backgroundImage: "url('/slidelowright.png')",
                    backgroundSize: '85%',
                    backgroundPosition: 'center top',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: '#f9fafb'
                  }}
                />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">{active.title}</h2>
                <p className="text-sm text-gray-700 sm:text-base">{active.description}</p>
              </div>
              <div>
                {active.highlights && active.highlights.length > 0 ? (
                  <ul className="space-y-2 text-sm text-gray-600">
                    {active.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Навигация снизу (визуально вынесена за границы слайда) */}
      <div className="absolute left-0 right-0 -bottom-10 flex items-center justify-between gap-4">
        <div className="flex flex-1 justify-center gap-2">
          {sliderContent.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`h-2 rounded-full transition ${
                idx === index ? 'w-8 bg-brand' : 'w-5 bg-gray-300 hover:bg-brand/60'
              }`}
              aria-label={`Переключить слайд ${idx + 1}`}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={prevSlide}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition hover:border-brand hover:text-brand"
            aria-label="Предыдущий слайд"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition hover:border-brand hover:text-brand"
            aria-label="Следующий слайд"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}

function MiniOffersSlider({ onNavigate }: { onNavigate: NavigateFn }) {
  const [index, setIndex] = useState(0)

  const miniOfferBackgrounds = [
    "url('/faceslide2.png')",
    "url('/faceslide2.png')",
    "url('/faceslide2.png')"
  ]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % miniOfferSlides.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [])

  const active = miniOfferSlides[index]

  const prevSlide = () => setIndex((prev) => (prev - 1 + miniOfferSlides.length) % miniOfferSlides.length)
  const nextSlide = () => setIndex((prev) => (prev + 1) % miniOfferSlides.length)

  return (
    <div 
      className="relative h-full flex flex-col justify-between p-6 pt-4 text-green-700"
      style={{
        backgroundImage: miniOfferBackgrounds[index],
        backgroundSize: '105% auto',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Полупрозрачный оверлей с градиентом */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/10 to-white/0" />
      
      <div className="relative z-10 text-left">
        <div className="inline-block rounded-full px-8 py-2 mb-2 border-2" style={{borderColor: '#fc6a06', backgroundColor: 'transparent'}}>
          <span className="text-base font-medium uppercase tracking-wider" style={{color: '#fc6a06'}}>СПЕЦПРЕДЛОЖЕНИЕ</span>
        </div>
        <h3 className="text-2xl font-medium mb-1" style={{color: '#065e75'}}>Онлайн-консультации.</h3>
        <h3 className="text-2xl font-medium mb-1" style={{color: '#065e75'}}>Очный прием в Израиле. Очный Прием в Москве.</h3>
        <p className="text-xl font-bold mb-1" style={{color: '#525352'}}>ЭЯЛЬ ФЕНИГ (Eyal Fenig)</p>
        <p className="text-lg mb-1" style={{color: '#525352'}}>Профессор, доктор медицинских наук. Онколог-радиолог.</p>
        <p className="text-lg mb-1" style={{color: '#525352'}}>Глава отделения радиотерапии в медицинском центре имени</p>
        <p className="text-lg mb-2" style={{color: '#525352'}}>Рабина(Rabin Medical Center), в больнице Бэйлинсон</p>
        <button 
          onClick={() => {
            window.scrollTo(0, 0);
            // Проверяем, залогинен ли пользователь
            const isLoggedIn = sessionStorage.getItem('isLoggedIn')
            if (isLoggedIn === 'true') {
              // Если залогинен, переходим сразу в личный кабинет
              onNavigate('/lk/patient');
            } else {
              // Если не залогинен, переходим на страницу входа
              onNavigate('/login');
            }
          }}
          className="rounded-full px-6 py-3 text-base font-bold text-white transition mt-6 hover:bg-orange-600" 
          style={{backgroundColor: '#fc6a06'}}
        >
          Открыть программу
        </button>
      </div>
      
      {/* Кнопки навигации */}
      <div className="absolute bottom-6 right-6 flex gap-2">
        <button
          type="button"
          onClick={prevSlide}
          className="rounded-full border border-white/50 bg-white/20 p-2 text-white transition hover:border-white hover:bg-white/30"
          aria-label="Предыдущий баннер"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          onClick={nextSlide}
          className="rounded-full border border-white/50 bg-white/20 p-2 text-white transition hover:border-white hover:bg-white/30"
          aria-label="Следующий баннер"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Индикаторы слайдов */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {miniOfferSlides.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full transition ${
              idx === index ? 'bg-white' : 'bg-white/40'
            }`}
            aria-label={`Переключить баннер ${idx + 1}`}
            onClick={() => setIndex(idx)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const navigateTo = useNavigationHelper()
  const [query, setQuery] = useState('')
  const [specialtySearch, setSpecialtySearch] = useState('')

  const searchResults = useMemo(() => {
    if (!query.trim()) return searchHints.slice(0, 6)
    return searchHints.filter((hint) => hint.toLowerCase().includes(query.trim().toLowerCase()))
  }, [query])

  const filteredSpecialties = useMemo(() => {
    if (!specialtySearch.trim() || specialtySearch.length > 1) {
      return doctorSpecialties
    }
    return doctorSpecialties.filter(group => 
      group.letter.toLowerCase() === specialtySearch.toLowerCase()
    )
  }, [specialtySearch])

  return (
    <div className="bg-white pb-16 space-y-2">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#020d15] via-[#032031] to-[#06364d] py-16 sm:py-24 lg:py-28">
        <span className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-[#125b7b]/35 blur-3xl" />
        <span className="pointer-events-none absolute -right-28 bottom-14 h-64 w-64 rounded-full bg-[#ff915c]/22 blur-[110px]" />
        <Container variant="wide">
          <div className="space-y-12 lg:space-y-16">
            <article className="relative aspect-[1024/281] overflow-hidden rounded-[20px] shadow-[0_30px_70px_-26px_rgba(3,28,41,0.85)]">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/main1_1.png')" }}
              />
              <div className="relative z-10 flex h-full flex-col gap-5 px-10 py-7 text-white sm:px-12 sm:py-8 lg:px-16 lg:py-9">
                <header className="space-y-1 text-left">
                  <h1 className="text-[24px] font-semibold tracking-tight sm:text-[26px] lg:text-[28px]">
                    <span className="text-white">Med</span>
                    <span style={{color: '#12d8f8'}}>Connect</span>
                  </h1>
                  <p className="text-[14px] font-medium text-[#e5f7ff] sm:text-[15px]">
                    Глобальный доступ к передовой медицине у вас дома
                  </p>
                </header>

                <div className="grid w-[72%] flex-1 items-stretch gap-3 text-[15px] text-[#e4f6ff] sm:grid-cols-2 lg:grid-cols-4">
                  <div className="relative h-full rounded-[22px] border border-white/50 bg-white/5 px-4 pt-8 pb-8">
                    <span className="absolute left-5 top-4 h-1.5 w-1.5 rounded-full bg-white" />
                    <p className="pl-5 leading-snug">
                      Консультации ведущих мировых специалистов (видео-, аудио, чат со сквозным шифрованием);
                    </p>
                  </div>
                  <div className="relative h-full rounded-[22px] border border-white/50 bg-white/5 px-4 pt-8 pb-8">
                    <span className="absolute left-5 top-4 h-1.5 w-1.5 rounded-full bg-white" />
                    <p className="pl-5 leading-snug">
                      Междисциплинарные консилиумы с участием международных экспертов;
                    </p>
                  </div>
                  <div className="relative rounded-[22px] border border-white/50 bg-white/5 px-3 pt-7 pb-7">
                    <span className="absolute left-5 top-4 h-1.5 w-1.5 rounded-full bg-white" />
                    <p className="pl-5 leading-snug">
                      Загрузка снимков КТ, МРТ, рентгена (DICOM); лабораторных данных и выписок;
                    </p>
                  </div>
                  <div className="relative rounded-[22px] border border-white/50 bg-white/5 px-3 pt-7 pb-7">
                    <span className="absolute left-5 top-4 h-1.5 w-1.5 rounded-full bg-white" />
                    <p className="pl-5 leading-snug">
                      Функциональный личный кабинет пациента
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <div className="relative rounded-3xl bg-[#031623]/95 p-5 shadow-[0_26px_70px_-32px_rgba(0,0,0,0.9)]">
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  if (searchResults.length > 0) {
                    navigateTo('/doctors')
                  }
                }}
                className="grid gap-3 sm:grid-cols-[4fr_1fr] sm:items-center"
              >
                <label htmlFor="search" className="search-label-text text-sm font-medium text-[#d7edf9]/90 sm:col-span-2">
                  Поиск специалиста, услуги или программы
                </label>
                <input
                  id="search"
                  name="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Например: дистанционный мониторинг"
                  className="h-11 w-full rounded-full border border-white/20 bg-white/10 px-4 text-sm text-[#e2f5ff] placeholder:text-[#5a7c93] focus:border-[#40c3ee] focus:outline-none focus:ring-2 focus:ring-[#40c3ee]"
                />
                <button
                  type="submit"
                  className="h-11 w-full rounded-full bg-[#020f19] text-sm font-bold text-[#dbefff] shadow-[0_14px_40px_-26px_rgba(0,0,0,0.9)] transition hover:bg-[#021725]"
                >
                  <span className="find-text">Найти</span>
                </button>

                <div className="sm:col-span-2">
                  <span className="text-xs uppercase tracking-wide text-[#6d9bb8]">Популярные запросы</span>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {searchResults.length > 0 ? (
                      searchResults.map((hint) => (
                        <button
                          key={hint}
                          onClick={() => {
                            if (hint.toLowerCase().includes('онколог')) {
                              navigateTo('/doctors')
                              setTimeout(() => {
                                window.scrollTo({ top: 0, behavior: 'auto' })
                              }, 100)
                            }
                          }}
                          className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                            hint.toLowerCase().includes('онколог') 
                              ? 'bg-orange-500 text-white hover:bg-orange-600' 
                              : 'bg-[#072233] text-[#3fbfe9] hover:bg-[#0a2e3f]'
                          }`}
                        >
                          {hint}
                        </button>
                      ))
                    ) : (
                      <span className="text-sm text-[#708da4]">Нет совпадений — попробуйте изменить запрос.</span>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Блоки 3 и 4 на слегка затемнённом общем фоне до «Экран 2» */}
      <section className="bg-[#ededed] py-16 sm:py-20 lg:py-24">
        <Container variant="wide">
          <div className="space-y-6 py-8">
            <div className="relative grid min-h-[360px] items-stretch gap-4 rounded-3xl bg-[#ededed] p-4 lg:grid-cols-[1.6fr,1fr]">
              <div className="flex h-full flex-col">
                <PromoSlider onNavigate={navigateTo} />
              </div>
              <div className="flex h-full flex-col gap-3">
                {infoBanners.map((banner) => (
                  <article
                    key={banner.id}
                    className="flex flex-1 items-stretch overflow-hidden rounded-lg bg-gray-50 shadow-sm"
                  >
                    <div className="flex flex-1 flex-col justify-start px-4 py-1 pr-3 md:pr-5">
                      {banner.id === 'management' && (
                        <div>
                          <h3 className="text-lg font-semibold" style={{color: '#035d72'}}>Med<span style={{color: '#f05b24'}}>Travel</span>.</h3>
                          <p className="text-sm font-bold leading-tight" style={{color: '#0b6079'}}>Координация и лечение зарубежом</p>
                          <p className="text-sm text-gray-700 leading-tight">Международная навигационная система</p>
                          <p className="text-sm text-gray-700 leading-tight">Для пациентов, нуждающихся в лечении</p>
                          <p className="text-sm text-gray-700 leading-tight">в другой стране.</p>
                        </div>
                      )}
                      {banner.id === 'monitoring' && (
                        <div>
                          <h3 className="text-lg font-semibold" style={{color: '#035d72'}}>Med<span style={{color: '#f05b24'}}>PharmAccess</span>.</h3>
                          <p className="text-sm font-bold leading-tight" style={{color: '#0b6079'}}>Международный фармдоступ</p>
                          <p className="text-sm font-bold leading-tight" style={{color: '#0b6079'}}>и логистика</p>
                          <p className="text-sm text-gray-700 leading-tight">Обеспечение современными лекарственными препаратми пациентов по всему миру</p>
                        </div>
                      )}
                      {banner.id === 'pharma' && (
                        <div>
                          <h3 className="text-lg font-semibold" style={{color: '#035d72'}}>Med<span style={{color: '#fc6a06'}}>Support</span>.</h3>
                          <p className="text-sm font-bold leading-tight" style={{color: '#12d9f9'}}>VIP-concierge 24/7</p>
                          <p className="text-sm font-bold text-gray-700 leading-tight">Персональный медецинский сервис</p>
                          <p className="text-sm text-gray-700 leading-tight">для пациентов, требующих максимального</p>
                          <p className="text-sm text-gray-700 leading-tight">упрвня поддержки и внимания</p>
                        </div>
                      )}
                    </div>
                    <div
                      className="hidden h-full w-16 min-w-[64px] bg-no-repeat sm:block md:w-20 lg:w-24"
                      style={{
                        backgroundImage: "url('/ilustrat1.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition:
                          banner.id === 'management'
                            ? 'right center'
                            : banner.id === 'monitoring'
                              ? '60% center'
                              : '80% center',
                      }}
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>
          
          {/* Кнопки-булеты по центру всей ширины экрана */}
          <div className="flex justify-center gap-4 mt-4 lg:col-span-2">
            <button
              onClick={() => {
                window.scrollTo(0, 0);
                navigateTo('/lk/patient');
              }}
              className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-12 py-3 text-base font-semibold text-white shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
            >
              Записаться на прием
            </button>
            <button
              onClick={() => {
                window.scrollTo(0, 0);
                navigateTo('/contact');
              }}
              className="rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 px-12 py-3 text-base font-semibold text-white shadow-lg hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105"
            >
              Получить консультацию
            </button>
          </div>
        </Container>
      </section>

      {/* Блок 1 */}
      <section className="border-t bg-white">
        <Container variant="wide">
          <div className="py-8">
            <header className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2 whitespace-nowrap">
                <span style={{color: '#035d72'}}>Med</span>
                <span style={{color: '#f05b24'}}>Travel</span>
                <span style={{color: '#0b6079'}}>. Организация и координация лечения пациентов за рубежом</span>
              </h2>
            </header>
            <div className="relative rounded-3xl overflow-hidden">
              <div
                className="h-80 bg-cover bg-center bg-no-repeat relative"
                style={{ backgroundImage: "url('/main3imidj.jpg')" }}
              >
                <div className="absolute inset-0 flex flex-col justify-center items-start space-y-3 px-4">
                  <div className="w-[45rem] h-16 rounded-lg flex items-center px-5" style={{ backgroundColor: '#063549CC' }}>
                    <span className="text-white text-base leading-snug">Глобальная сеть медицинских партнеров и API-интеграция: ведущие клиники Ближнего Востока, Европы, США, СНГ и Азии</span>
                  </div>
                  <div className="w-[45rem] h-16 rounded-lg flex items-center px-5" style={{ backgroundColor: '#02111D66' }}>
                    <span className="text-white text-base leading-snug">Универсальный стандарт взаимодействия: синхронизация лечения и обмена данными</span>
                  </div>
                  <div className="w-[45rem] h-16 rounded-lg flex items-center px-5" style={{ backgroundColor: '#063549CC' }}>
                    <span className="text-white text-base leading-snug">Многоязычная инфраструктура нового поколения: безбарьерные коммуникации в режиме реального времени</span>
                  </div>
                  <div className="w-[45rem] h-16 rounded-lg flex items-center px-5" style={{ backgroundColor: '#02111D66' }}>
                    <span className="text-white text-base leading-snug">Профессиональная медицинская координация: консилиумы, маршрутизация, перевод медицинских документов, сопровождение пациентов</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Блок 2 */}
      <section className="border-t bg-gray-50 py-8">
        <Container variant="wide">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="h-[24rem] relative">
              <div className="h-full rounded-3xl">
                <MiniOffersSlider onNavigate={navigateTo} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Блоки 3 и 4 на слегка затемнённом общем фоне до «Экран 2» */}
      <section className="bg-[#031623] py-16 sm:py-20 lg:py-24">
        <span className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-[#125b7b]/35 blur-3xl" />
        <span className="pointer-events-none absolute -right-28 bottom-14 h-64 w-64 rounded-full bg-[#ff915c]/22 blur-[110px]" />
        <Container variant="wide">
          <div className="space-y-8">
            <div className="relative rounded-3xl bg-white/5 backdrop-blur-sm p-6 shadow-[0_30px_70px_-26px_rgba(3,28,41,0.85)]" id="screen-3-clinics">
              <div className="space-y-6">
                <header className="text-center">
                  <h2 className="text-2xl font-semibold sm:text-3xl" style={{color: '#10ceee'}}>Клиники Израиля</h2>
                </header>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {clinicsIsrael.map((clinic) => (
                    <article 
                      key={clinic.title} 
                      className="group relative rounded-2xl bg-gradient-to-br from-orange-500/20 via-amber-400/20 to-cyan-400/20 p-px overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:from-orange-500/30 hover:via-amber-400/30 hover:to-cyan-400/30 cursor-pointer"
                      style={{
                        boxShadow: '0 0 15px -3px rgba(251, 146, 60, 0.2), 0 0 30px -5px rgba(34, 211, 238, 0.15)'
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-amber-400/10 to-cyan-400/10 group-hover:from-orange-500/20 group-hover:via-amber-400/20 group-hover:to-cyan-400/20 transition-all duration-300" />
                      <div className="relative h-full rounded-2xl bg-gradient-to-br from-[#02111d] to-[#052436] p-4 group-hover:from-[#031529] group-hover:to-[#062847] transition-all duration-300">
                        <h3 className="bg-gradient-to-r from-[#d46b19] to-[#27c2d4] bg-clip-text text-transparent text-lg font-bold group-hover:from-[#d46b19] group-hover:to-[#27c2d4] transition-all duration-300">
                          {clinic.title}
                        </h3>
                        <p className="mt-2 text-gray-300 text-sm group-hover:text-gray-200 transition-all duration-300">{clinic.subtitle}</p>
                        <div className="absolute inset-0 rounded-2xl border border-cyan-400/20 group-hover:border-cyan-400/40 transition-all duration-300" />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative" style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.07), rgba(0,0,0,0.07)), url(/baner5_2.jpg)', backgroundSize: 'cover, cover', backgroundPosition: 'center, center', minHeight: '800px'}}>
        <Container variant="wide">
          <div className="relative overflow-hidden">
            <div className="h-auto relative">
              <div className="w-full p-6">
                <div className="space-y-6">
                  <header className="text-center">
                    <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">Специализации врачей</h2>
                    
                    {/* Поисковое окно с переливной рамкой */}
                    <div className="relative mx-auto mt-4 max-w-md rounded-2xl bg-gradient-to-br from-orange-500/40 via-amber-400/40 to-cyan-400/40 p-px shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                      <div className="relative flex items-center gap-3 rounded-2xl bg-white px-4 py-2">
                        <input 
                          type="text"
                          placeholder="Поиск по букве..."
                          value={specialtySearch}
                          onChange={(e) => setSpecialtySearch(e.target.value)}
                          className="flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-500 outline-none"
                        />
                        <button 
                          type="button"
                          onClick={() => console.log('Поиск')}
                          className="rounded-full bg-gradient-to-r from-orange-500/60 to-cyan-500/60 p-1.5 text-white transition hover:from-orange-500/80 hover:to-cyan-500/80"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </header>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 -mx-6 px-6">
                  {filteredSpecialties.map((group) => (
                    <article key={group.letter} className="group relative rounded-2xl bg-gradient-to-br from-orange-500/40 via-amber-400/40 to-cyan-400/40 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                      <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white py-4 pl-12 pr-2">
                        <div className="absolute top-0 bottom-0 left-1 right-1 rounded-2xl border border-cyan-400/40" />
                        <p className="absolute left-1/2 -translate-x-1/2 text-sm font-bold uppercase tracking-wide text-gray-500">{group.letter}</p>
                        <ul className="mt-6 space-y-1 text-base text-gray-700">
                        {group.items.map((name) => (
                          <li key={name}>
                            {name === 'Онкологи' ? (
                              <Link 
                                to="/doctors" 
                                className="text-brand hover:text-brand-dark relative z-10"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {name}
                              </Link>
                            ) : (
                              name
                            )}
                          </li>
                        ))}
                      </ul>
                      </div>
                    </article>
                  ))}
                </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t bg-white">
        <Container variant="wide">
          <div className="space-y-5 py-0">
            {screen5Banners.map((banner) => (
              <article key={banner.id} className={`relative overflow-hidden rounded-3xl ${banner.id === "personal-management" ? "bg-white p-0 h-80" : banner.id === "diagnostics" ? "bg-gray-200 p-6 h-80" : "bg-white p-6 h-80"}`}>
                {banner.id === "personal-management" && (
                  <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ 
                      backgroundImage: "url('/fonvipcon.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                  >
                    <div className="absolute top-4 left-20">
                      <div className="group relative rounded-2xl bg-gradient-to-br from-orange-500/40 via-amber-400/40 to-cyan-400/40 p-px overflow-hidden shadow-lg inline-block" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25), 0 0 20px rgba(255, 255, 255, 0.5)'}}>
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                        <div className="relative rounded-2xl bg-gray-900 px-4 py-0.5">
                          <h3 className="font-medium text-center" style={{fontSize: '1.8rem'}}>
                            <span style={{color: '#12d9f9'}}>Med</span>
                            <span style={{color: '#fc6a06'}}>Support</span>
                          </h3>
                        </div>
                      </div>
                      <p className="mt-1 w-4/5 whitespace-nowrap" style={{fontSize: '1.8rem', color: '#13d4f2'}}>
                        Персональный медицинский ассистент 24/7 (VIP-concierge)
                      </p>
                      <ul className="mt-2 space-y-1 text-white text-sm">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Поддержка и взаимодействия 24/7</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Экспресс-доступ к консультациям топовых медицинских экспертов</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Тотальная координация лечения, диагностики, логистики</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>VIP-логистика: координация, сопровождение, перевод, трансфер, проживание</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Исчерпывающее постлечебная поддержка</span>
                        </li>
                      </ul>
                    </div>
                    <div className="absolute bottom-6 left-20">
                      <button 
                        onClick={() => {
                          window.scrollTo(0, 0);
                          navigateTo('/lk/patient');
                        }}
                        className="rounded-full px-6 py-3 text-sm font-semibold text-black shadow-lg transition-colors duration-200" 
                        style={{backgroundColor: '#13d4f2'}}
                      >
                        Записаться на консультацию
                      </button>
                    </div>
                    
                    {/* Скругленный квадрат в правой части */}
                    <div className="absolute right-16 top-1/2 -translate-y-1/2 w-72 h-72 rounded-2xl overflow-hidden shadow-xl">
                      <img 
                        src="/banconiside.png" 
                        alt="VIP concierge"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                )}
                {banner.id === "diagnostics" && (
                  <div className="relative z-10 h-full flex items-start p-6 pt-2 pb-2">
                    <div className="w-2/3 h-full flex flex-col justify-between">
                      <article className="group relative rounded-full bg-gradient-to-br from-orange-500/40 via-amber-400/40 to-cyan-400/40 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                        <div className="relative h-full rounded-full bg-blue-50 py-3 pl-16" style={{minHeight: '100px'}}>
                          <div className="absolute inset-0 rounded-full border border-cyan-400/40" />
                          <p className="text-gray-800 text-lg font-medium leading-tight">
                            <span className="font-semibold text-orange-500">Доступ к уникальным</span> фармакогенетическим<br />
                            диагностическим инструментом для персонализации<br />
                            психофармакотерапии.
                          </p>
                        </div>
                      </article>
                      <article className="group relative rounded-full bg-gradient-to-br from-orange-500/40 via-amber-400/40 to-cyan-400/40 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                        <div className="relative h-full rounded-full bg-blue-50 py-3 pl-16" style={{minHeight: '100px'}}>
                          <div className="absolute inset-0 rounded-full border border-cyan-400/40" />
                          <p className="text-gray-800 text-lg font-medium leading-tight">
                            <span className="font-semibold text-orange-500">Генетическое тестирование</span> для анализа<br />
                            метаболических процессов и подбора лекарств<br />
                            без проб и ошибок.
                          </p>
                        </div>
                      </article>
                    </div>
                    <div className="absolute -top-5 right-20">
                      <img src="/logomedrest.png" alt="Logo Medrest" className="w-44 h-44 object-contain" />
                    </div>
                    <div className="absolute top-1/4 right-16">
                      <img src="/logo2rest.png" alt="Logo 2 Rest" className="w-52 h-52 object-contain" />
                    </div>
                    <div className="absolute bottom-2 right-6">
                      <button 
                        onClick={() => {
                          window.scrollTo(0, 0);
                          navigateTo('/lk/patient');
                        }}
                        className="group relative rounded-full px-8 py-2 text-base font-semibold text-black shadow-lg transition-all duration-300" 
                        style={{backgroundColor: '#13d4f2'}}
                      >
                        <span className="relative z-10">Записаться на консультацию</span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Нижняя секция с онлайн-мониторингом */}
      <section className="relative bg-gray-200 py-24 -mx-6 px-6 mb-0">
        <Container variant="wide">
          <div className="relative h-80 rounded-3xl overflow-hidden">
            <img src="/baner5_2.png" alt="Дистанционный мониторинг здоровья" className="w-full h-full object-cover" />
            <div className="absolute top-6 right-20">
              <div className="group relative rounded-full overflow-hidden shadow-lg transition-all duration-300">
                <div className="relative rounded-full bg-white px-6 py-0.5 border-2" style={{borderColor: '#fc6a06'}}>
                  <p className="text-lg font-semibold" style={{color: '#fc6a06'}}>
                    Онлайн-мониторинг здоровья
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute top-20 right-20 w-[700px] text-right">
              <p className="text-3xl font-bold" style={{color: '#055d72'}}>
                Дистанционный мониторинг здоровья
              </p>
              <div className="text-lg font-medium mt-2" style={{color: '#055d75'}}>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <div className="flex items-start ml-32">
                    <span>•</span>
                    <div className="ml-2">
                      <div>Инновационные</div>
                      <div>устройства</div>
                    </div>
                  </div>
                  <div className="flex items-start ml-6">
                    <span>•</span>
                    <div className="ml-2">
                      <div>Передача</div>
                      <div>данных</div>
                    </div>
                  </div>
                  <div className="flex items-start ml-24">
                    <span>•</span>
                    <div className="ml-2">
                      <div>Анализ и</div>
                      <div>обратная связь</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-6 right-20">
              <div className="group relative rounded-full overflow-hidden shadow-lg transition-all duration-300">
                <button 
                  onClick={() => {
                    // Гарантируем открытие страницы сверху
                    window.scrollTo(0, 0);
                    navigateTo('/contact');
                  }}
                  className="relative rounded-full px-6 py-1.5 text-base font-semibold transition-all duration-300 transform hover:scale-105" style={{backgroundColor: '#fc6a06', color: 'white'}}
                >
                  Подключиться сейчас
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
