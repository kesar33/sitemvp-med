import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Container from '@/components/Container'

const heroHighlights = [
  {
    title: 'Каталог MedByClick',
    description:
      'Собираем международные клинические программы, проверяем актуальность и готовим досье для пациента на понятном языке.',
  },
  {
    title: 'Команда кураторов',
    description:
      'Объясняем требования протокола, организуем связь с центром исследования и сопровождаем подачу заявки.',
  },
  {
    title: 'Телемедицинская поддержка',
    description:
      'Помогаем пройти предскрининг онлайн, подключаем дистанционный мониторинг и ведём пациента между визитами.',
  },
]

const fastTrackSteps = [
  {
    title: 'Заявка',
    description: 'Пациент заполняет короткую анкету, куратор проверяет медицинские документы и цели участия.',
  },
  {
    title: 'Отбор и консультации',
    description: 'Собираем мнения ведущих специалистов, сопоставляем показания и формируем shortlist доступных программ.',
  },
  {
    title: 'Подбор исследований',
    description: 'Готовим досье: требования протокола, график визитов, логистику и финансовые условия участия.',
  },
  {
    title: 'Оформление участия',
    description: 'Согласуем документы, подключаем страховые и юридические сервисы, организуем перелёты и проживание.',
  },
]

const trialClusters = [
  {
    title: 'Онкология',
    description: 'Иммунотерапия, таргетные препараты, клеточные технологии и исследования сочетанных протоколов.',
    tags: ['CAR-T программы', 'Неоадъювантные схемы', 'Адъювантная терапия', 'Редкие нозологии'],
  },
  {
    title: 'Неврология',
    description: 'Программы для пациентов с рассеянным склерозом, болезнью Паркинсона и нейродегенеративными патологиями.',
    tags: ['Генная терапия', 'Нейростимуляция', 'Цифровые биомаркеры'],
  },
  {
    title: 'Кардиология',
    description: 'Исследования по сердечной недостаточности, аритмиям и восстановлению после кардиохирургии.',
    tags: ['Интервенционные методы', 'Телеметрия', 'Регенеративные подходы'],
  },
  {
    title: 'Эндокринология',
    description: 'Современные программы по диабету, ожирению, метаболическим нарушениям и редким синдромам.',
    tags: ['Инновационные препараты', 'Манжеты и сенсоры', 'Комбинированные протоколы'],
  },
]

const studyShowcase = [
  {
    name: 'LEAP-2024',
    focus: 'Онкоиммунология',
    summary: 'Фаза II. Комбинация PD-1 ингибиторов и клеточной терапии при метастатическом колоректальном раке.',
  },
  {
    name: 'NEURO-IMPROVE',
    focus: 'Неврология',
    summary: 'Фаза III. Инфузионные препараты для замедления прогрессии болезни Паркинсона у пациентов 50+. ',
  },
  {
    name: 'HEART-RESET',
    focus: 'Кардиология',
    summary: 'Фаза IIb. Регенеративная терапия после инфаркта миокарда с дистанционным наблюдением через MedByClick.',
  },
]

const evidenceBlocks = [
  {
    title: 'Главные цели',
    items: [
      'Расширить доступ к международным программам исследований.',
      'Сократить время от подачи заявки до скрининга.',
      'Обеспечить прозрачную коммуникацию между пациентом, клиникой и спонсором исследования.',
    ],
  },
  {
    title: 'Как мы работаем',
    items: [
      'Формируем индивидуальный досье: анамнез, сопутствующая терапия, целевые показатели.',
      'Направляем на предскрининговые исследования и консилиумы.',
      'Обеспечиваем согласование расписания визитов и логистики.',
    ],
  },
  {
    title: 'Цифры и факты',
    items: ['24/7 поддержка координаторов', '15+ стран-партнёров', '75% пациентов проходят предскрининг с первого раза'],
  },
]

const supportBlocks = [
  {
    title: 'Пациентам',
    description:
      'Получите персонального координатора, помощь в сборе документов и переводах. Организуем перелёт, проживание, страховку и связь с клиникой.',
  },
  {
    title: 'Врачам и клиникам',
    description:
      'Передаём подготовленные досье, помогаем оперативно обмениваться результатами и подключаем удалённый мониторинг пациента.',
  },
  {
    title: 'Партнёрам и фармкомпаниям',
    description:
      'Поддерживаем набор пациентов, следим за соблюдением протокола, проводим цифровой сбор данных и коммуникацию с участниками исследования.',
  },
]

const expertServices = [
  {
    title: 'Дистанция и логистика',
    bullet: 'Организуем визы, билеты, проживание и услуги переводчика. Сопровождаем семью участника исследования.',
  },
  {
    title: 'Медицинский кейс',
    bullet: 'Обновляем медицинскую документацию, переводим выписки и собираем согласия. Создаём цифровое досье в защищённом облаке.',
  },
  {
    title: 'Цифровой контроль',
    bullet: 'Подключаем телеметрию, носимые устройства и мобильное приложение MedByClick для отслеживания всех визитов.',
  },
]

export default function ClinicalTrials() {
  const navigate = useNavigate()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const handleContactClick = () => {
    navigate('/contact')
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }, 100)
  }

  return (
    <div className="bg-gradient-to-r from-[#02111d] via-[#052436] to-[#063549] pb-16">
      <section>
        <Container variant="wide">
          <div className="relative space-y-4 py-6">
            {/* Блок 1 – слоган и пояснительный текст */}
            <div 
              className="relative rounded-3xl border border-transparent bg-white/10 p-6 shadow-sm overflow-hidden"
              style={{ 
                backgroundImage: 'url(/banerclin1.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                minHeight: '350px'
              }}
            >
              <div className="relative z-10 mt-2 space-y-3 ml-8">
                <h1 className="text-[22px] font-semibold leading-snug sm:text-[24px] text-white">
                  <span className="text-white">MedByclick</span>
                  <span className="text-[#ff874f]"> Trials.</span> – надёжный навигатор в<br/>системе медицинских клинических испытаний по всему миру
                </h1>
                <h2 className="text-[18px] font-semibold leading-snug text-[#4ad2ff]">
                  <span className="text-[#4ad2ff]">Доступ к передовой медицине:</span> участие в<br/>международных клинических испытаниях
                </h2>
                <p className="text-[15px] leading-relaxed text-gray-100">
                  Участие в клинических испытаниях – это не<br/>эксперимент, а строго регулируемый научный процесс, который даёт<br/>возможность пациентам получить доступ к дополнительным вариантам<br/>лечения и высококачественному медицинскому контролю<br/>в стиуациях, когда стандартные протоколы и терапия не приносят результат.
                </p>
              </div>
            </div>

            {/* Блок 2 – поисковая строка */}
            <div className="relative">
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  className="h-11 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-[#e2f5ff] placeholder:text-[#5a7c93] focus:border-[#40c3ee] focus:outline-none focus:ring-2 focus:ring-[#40c3ee]"
                  placeholder="Поисковая строка для быстрого поиска специалиста по специализации, симптомам, названию болезни"
                />
                <button
                  type="button"
                  className="h-11 rounded-full bg-[#020f19] border border-white/20 px-14 text-sm font-bold text-[#dbefff] shadow-[0_14px_40px_-26px_rgba(0,0,0,0.9)] transition hover:bg-[#021725] hover:border-white/30"
                >
                  <span className="find-text">Найти</span>
                </button>
              </div>
            </div>

            {/* Блок 3 – кнопка запроса консультации */}
            <div className="relative">
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="inline-flex rounded-full bg-[#ff9d57] px-8 py-3 text-[13px] font-semibold uppercase tracking-[0.12em] shadow-[0_10px_26px_-18px_rgba(255,157,87,0.9)] transition hover:bg-[#ff874f] hover:shadow-[0_12px_30px_-20px_rgba(255,157,87,1)]"
                  style={{ color: '#082427' }}
                >
                  Задать вопрос / Получить консультацию
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#0d3c4c] py-8">
        <Container variant="wide">
          <div className="space-y-4 py-6 -mt-8">

            {/* Блок 4 – карточки этапов */}
            <div className="relative">
              <div className="mt-4 space-y-4">
                <h2 className="text-2xl font-semibold text-center text-[#00bfff]">Этапы включения в клинические испытания</h2>

                <div className="grid gap-6 md:grid-cols-3" style={{ marginBottom: '-6rem' }}>
                  <div className="w-full rounded-xl border-2 border-blue-900 overflow-hidden" style={{ height: 'calc(100% * 0.95)', aspectRatio: '1/1' }}>
                    <img 
                      src="/clinstep1.png" 
                      alt="Этап 1" 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full rounded-xl border-2 border-blue-900 overflow-hidden" style={{ height: 'calc(100% * 0.95)', aspectRatio: '1/1' }}>
                    <img 
                      src="/clinstep2.png" 
                      alt="Этап 2" 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full rounded-xl border-2 border-blue-900 overflow-hidden" style={{ height: 'calc(100% * 0.95)', aspectRatio: '1/1' }}>
                    <img 
                      src="/clinstep3.png" 
                      alt="Этап 3" 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full rounded-xl border-2 border-blue-900 overflow-hidden" style={{ aspectRatio: '1/1', maxHeight: '60%' }}>
                    <img 
                      src="/clinstep4.png" 
                      alt="Этап 4" 
                      className="w-full h-full object-contain object-scale-up"
                      style={{ transform: 'scale(1.1)' }}
                    />
                  </div>
                  <div className="w-full rounded-xl border-2 border-blue-900 overflow-hidden" style={{ aspectRatio: '1/1', maxHeight: '60%' }}>
                    <img 
                      src="/clinstep5.png" 
                      alt="Этап 5" 
                      className="w-full h-full object-contain object-scale-up"
                      style={{ transform: 'scale(1.1)' }}
                    />
                  </div>
                  <div className="w-full rounded-xl border-2 border-blue-900 overflow-hidden" style={{ aspectRatio: '1/1', maxHeight: '60%' }}>
                    <img 
                      src="/clinstep6.png" 
                      alt="Этап 6" 
                      className="w-full h-full object-contain object-scale-up"
                      style={{ transform: 'scale(1.1)' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

            <section>
        <Container variant="wide">
          <div className="space-y-6 py-6">
            <div className="relative -mt-2 rounded-3xl border border-gray-200 bg-white/95 p-6 shadow-sm">
              <header className="mb-4 border-b border-gray-200 pb-3 text-center">
                <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">Каталог исследований</h2>
              </header>

              {/* Заголовок 1: Онкология */}
              <section className="space-y-3">
                <div className="flex items-center justify-center">
                  <div className="bg-orange-500/10 px-6 py-2 rounded-full border border-orange-500/30">
                    <h3 className="text-[15px] font-semibold text-[#009b3a] text-center">Онкология</h3>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {/* Карточка 1 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование Ziftomenib при остром миелоидном лейкозе
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Исследование безопасности и переносимости комбинаций зифтомениба (ziftomenib) с другими препаратами
                          (венетоклакс/азацитидин или 7+3) у взрослых пациентов с рецидивирующим или рефрактерным ОМЛ с мутацией NPM1
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>

                  {/* Карточка 2 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование TRANSFORM при раке предстательной железы
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Масштабное исследование, направленное на поиск лучшего алгоритма скрининга рака предстательной железы,
                          объединяющее анализы крови на ПСА, расширенные генетические тесты и МРТ-сканирование для более раннего
                          выявления агрессивных форм заболевания
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>

                  {/* Карточка 3 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование Palsonify при карциноидном синдроме
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Запущено исследование III фазы CAFE RNDR для оценки эффективности пероральной терапии Palsonify у взрослых
                          с карциноидным синдромом, связанным с нейроэндокринными опухолями
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="mt-3 flex justify-end">
                  <div className="inline-flex items-center bg-gray-100 px-4 py-1.5 rounded-full border border-gray-300">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-gray-700 hover:text-gray-900"
                    >
                      Далее
                      <span aria-hidden="true" className="text-lg leading-none">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Заголовок 2: Орфанные заболевания */}
              <section className="mt-8 space-y-3">
                <div className="flex items-center justify-center">
                  <div className="bg-orange-500/10 px-6 py-2 rounded-full border border-orange-500/30">
                    <h3 className="text-[15px] font-semibold text-[#009b3a] text-center">Орфанные заболевания</h3>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {/* Карточка 4 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование EMPEROR при синдроме Драве
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Клиническое исследование III фазы (NCT06872125), изучающее инъекционную терапию zorevenursen у детей и
                          подростков (от 2 до 17 лет) с синдромом Драве
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>

                  {/* Карточка 5 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование Terlizutlab при диабете 1 типа
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Исследование III фазы, проверяющее возможность замедления прогрессирования или предотвращения развития
                          диабета 1 типа у молодых людей
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>

                  {/* Карточка 6 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование MCO-010 при пигментном ретините
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Изучение эффективности экспериментальной генной терапии MCO-010 для лечения наследственных заболеваний
                          сетчатки глаза
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="mt-3 flex justify-end">
                  <div className="inline-flex items-center bg-gray-100 px-4 py-1.5 rounded-full border border-gray-300">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-gray-700 hover:text-gray-900"
                    >
                      Далее
                      <span aria-hidden="true" className="text-lg leading-none">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Болезнь Альцгеймера */}
              <section className="mt-6 space-y-3">
                <div className="flex items-center justify-center">
                  <div className="bg-orange-500/10 px-6 py-2 rounded-full border border-orange-500/30">
                    <h3 className="text-[15px] font-semibold text-[#009b3a] text-center">Болезнь Альцгеймера</h3>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {/* Карточка 7 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование KarXT при болезни Альцгеймера
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Исследование фазы 3 для оценки эффективности и безопасности комбинации KarXT + KarXT-EC для лечения
                          когнитивных нарушений, связанных с лёгкой или умеренной болезнью Альцгеймера.
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>

                  {/* Карточка 8 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование E2814 при болезни Альцгеймера
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Многоцентровое исследование фазы 3, направленное на определение дозировки препарата E2814 в сочетании
                          с леканемабом у пациентов с ранней стадией болезни Альцгеймера.
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>

                  {/* Карточка 9 */}
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-400 via-cyan-400 to-cyan-300 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 25px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-400/20 to-cyan-400/20" />
                    <div className="relative h-full rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/40" />
                      <div className="space-y-2">
                        <h4 className="text-[16px] font-semibold text-[#2e798a]">
                          Исследование AHEAD 3-45
                        </h4>
                        <p className="text-[14px] leading-snug text-[#747475]">
                          Исследование III фазы с использованием препарата леканемаб (lecanemab) для людей с доклинической
                          стадией болезни Альцгеймера.
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[14px] font-semibold text-[#5899a7]">
                        <span>III фаза</span>
                        <span>Идёт набор пациентов</span>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="mt-3 flex justify-end">
                  <div className="inline-flex items-center bg-gray-100 px-4 py-1.5 rounded-full border border-gray-300">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-gray-700 hover:text-gray-900"
                    >
                      Далее
                      <span aria-hidden="true" className="text-lg leading-none">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* Блок 6 – Инфографика «Фазы клинических испытаний» */}
            <div className="relative rounded-3xl border border-gray-200 bg-center shadow-sm" style={{backgroundImage: "url('/fase1_4.jpg')", height: '550px', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
              <div className="relative h-full p-8">
              <div className="absolute bottom-0 left-0 right-0 text-center">
                <p className="text-cyan-400 text-lg">
                  После успешноого завершения фазы III препарат обобряют для открытой продажи
                </p>
                <p className="text-white text-lg font-semibold mt-2">
                  Основное направление MedByClick в области помощи пациентам в вопросах участия в клинических испытаниях -<br/>
                  поиск и подбор подходящего исследования на III фазе испытания.
                </p>
              </div>
              </div>
            </div>

            {/* Блок 7 – новый блок с фоном clinfaselow.png */}
            <div className="relative rounded-3xl border border-gray-200 bg-center shadow-sm" style={{backgroundImage: "url('/clinbanlow.png')", height: '765px', backgroundSize: '100%'}}>
              <div className="relative h-full p-8">
              </div>
            </div>

            {/* Блок 8 – новый блок с фоном clinbanlow2.png */}
            <div className="relative rounded-3xl border border-gray-200 bg-center shadow-sm" style={{backgroundImage: "url('/clinbanlow2.png')", height: '460px', backgroundSize: '100%'}}>
              <div className="relative h-full p-8">
              </div>
            </div>
          </div>
        </Container>
      </section>

          </div>
  )
}
