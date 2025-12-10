// Конфигурация меню, чтобы ссылки можно было редактировать в одном месте
export type SecondaryLink = {
  label: string
  href: string
}

export type MainMenuItem = {
  label: string
  description: string
  href: string
  comingSoon?: boolean // Флаг для разделов-заглушек
}

export const secondaryLinks: SecondaryLink[] = [
  { label: 'О компании', href: '#' },
  { label: 'Рекламодателям', href: '#' },
  { label: 'Пресс-центр', href: '#' },
  { label: 'Вакансии', href: '#' },
]

export const mainMenuItems: MainMenuItem[] = [
  {
    label: 'Телемедицина',
    description: 'Онлайн-консультации, мониторинг и управление лечением.',
    href: '/',
  },
  {
    label: 'Клинические испытания',
    description: 'Поиск актуальных программ и участие пациентов.',
    href: '/trials',
  },
  {
    label: 'Врачи и клиники',
    description: 'Подбор специалистов и медицинских учреждений.',
    href: '/doctors',
  },
  {
    label: 'Аптека',
    description: 'Поиск лекарств и заказ медикаментов.',
    href: '#',
  },
  {
    label: 'Образование',
    description: 'Образовательные программы и курсы для специалистов.',
    href: '#',
    comingSoon: true,
  },
  {
    label: 'AI-assistent',
    description: 'Интеллектуальный помощник для поддержки пациентов.',
    href: '#',
    comingSoon: true,
  },
  {
    label: 'Events',
    description: 'Мероприятия, конференции и вебинары.',
    href: '#',
    comingSoon: true,
  },
  {
    label: 'Тарифы',
    description: 'Платные услуги и ценовые планы.',
    href: '#',
  },
]
