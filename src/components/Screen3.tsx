import Container from './Container'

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
]

export function Screen3() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#020d15] via-[#032031] to-[#06364d] py-24 sm:py-36 lg:py-40">
      <span className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-[#125b7b]/35 blur-3xl" />
      <span className="pointer-events-none absolute -right-28 bottom-14 h-64 w-64 rounded-full bg-[#ff915c]/22 blur-[110px]" />
      <Container variant="wide">
        <div className="relative rounded-3xl bg-white/5 p-8 backdrop-blur-sm" id="screen-3-clinics">
          <span className="absolute left-8 top-0 -translate-y-1/2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-md border border-white/20">
            Блок 3 · клиники
          </span>
          <div className="space-y-6">
            <header className="space-y-2 text-center md:text-left text-white">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">Клиники и врачи — партнёры MedByClick</h2>
              <p className="text-sm text-white/90 md:max-w-3xl">
                Собрали ключевые клиники Израиля и Европы, с которыми работаем на постоянной основе. Пользователь видит, что доступ к инфраструктуре уже организован.
              </p>
              <p className="rounded-xl bg-white/10 px-4 py-2 text-xs text-white/80 md:max-w-3xl backdrop-blur-sm border border-white/20">
                По макету предполагается карточная сетка: заголовок клиники + краткий дескриптор. Для мобильной версии карточки идут одной колонкой.
              </p>
            </header>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {clinicsIsrael.map((clinic) => (
                <article key={clinic.title} className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm hover:bg-white/20 transition-colors">
                  <h3 className="text-base font-semibold text-white">{clinic.title}</h3>
                  <p className="mt-1 text-white/80">{clinic.subtitle}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
