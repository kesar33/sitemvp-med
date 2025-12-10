// Статические данные о врачах для раздела "Врачи и клиники"
// В реальном проекте эти данные будут приходить из CMS или API.
export type DoctorProfile = {
  id: string
  fullName: string
  specialization: string
  clinic: string
  experience: string
  locationTags: string[] // Системы организма, с которыми работает врач
  methodTags: string[] // Методы лечения
  description: string
  photoUrl: string
}

export const doctorProfiles: DoctorProfile[] = [
  {
    id: 'doc-1',
    fullName: 'Анна Кац, д.м.н.',
    specialization: 'Онколог-химиотерапевт',
    clinic: 'Медицинский центр Tel Aviv Oncology',
    experience: '18 лет практики',
    locationTags: ['Пищеварительная система'],
    methodTags: ['Химиотерапия', 'Таргетная терапия'],
    description: 'Специализируется на лечении колоректального рака, автор более 40 публикаций.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+AK',
  },
  {
    id: 'doc-2',
    fullName: 'Давид Розенберг',
    specialization: 'Онколог-радиолог',
    clinic: 'Hadassah Oncology Center',
    experience: '15 лет практики',
    locationTags: ['Органы дыхания'],
    methodTags: ['Лучевая терапия'],
    description: 'Проводит персонализированные схемы лучевой терапии при опухолях лёгких и средостения.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+DR',
  },
  {
    id: 'doc-3',
    fullName: 'Тамара Левин',
    specialization: 'Онколог-гематолог',
    clinic: 'Sheba Medical Center',
    experience: '12 лет практики',
    locationTags: ['Кроветворная система'],
    methodTags: ['Клеточная терапия', 'Иммунотерапия'],
    description: 'Разрабатывает протоколы CAR-T терапии для взрослых пациентов.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+TL',
  },
  {
    id: 'doc-4',
    fullName: 'Эмиль Фишер',
    specialization: 'Онко-хирург',
    clinic: 'Assuta Complex',
    experience: '20 лет практики',
    locationTags: ['Мочеполовая система'],
    methodTags: ['Хирургия', 'Робот-ассистированные операции'],
    description: 'Выполнил более 1500 операций по поводу рака предстательной железы.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+EF',
  },
  {
    id: 'doc-5',
    fullName: 'Ирина Барклай',
    specialization: 'Онколог-радиохирург',
    clinic: 'Rambam Health Care Campus',
    experience: '14 лет практики',
    locationTags: ['Нервная система'],
    methodTags: ['Лучевая терапия', 'Гамма-нож'],
    description: 'Фокус на радиохирургии опухолей головного мозга и позвоночника.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+IB',
  },
  {
    id: 'doc-6',
    fullName: 'Леонид Эйтан',
    specialization: 'Онколог-иммунолог',
    clinic: 'Ichilov Oncology Institute',
    experience: '11 лет практики',
    locationTags: ['Кожа'],
    methodTags: ['Иммунотерапия'],
    description: 'Проводит клинические исследования новых иммунных препаратов при меланоме.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+LE',
  },
  {
    id: 'doc-7',
    fullName: 'Мария Пратт',
    specialization: 'Онколог-физиотерапевт',
    clinic: 'Rehab Oncology Center',
    experience: '9 лет практики',
    locationTags: ['Опорно-двигательная система'],
    methodTags: ['Реабилитация', 'Физиотерапия'],
    description: 'Занимается восстановлением после онко-ортопедических операций.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+MP',
  },
  {
    id: 'doc-8',
    fullName: 'Сара Коэн',
    specialization: 'Онколог-гинеколог',
    clinic: 'Hadassah Ein Kerem',
    experience: '16 лет практики',
    locationTags: ['Женская репродуктивная система'],
    methodTags: ['Хирургия', 'Химиотерапия'],
    description: 'Ведет программы органосберегающего лечения рака яичников и шейки матки.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+SC',
  },
  {
    id: 'doc-9',
    fullName: 'Натаниэль Гросс',
    specialization: 'Педиатрический онколог',
    clinic: 'Dana-Dwek Children’s Hospital',
    experience: '13 лет практики',
    locationTags: ['Детская онкология'],
    methodTags: ['Химиотерапия', 'Иммунотерапия'],
    description: 'Работает с редкими детскими опухолями и семейными консультациями.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+NG',
  },
  {
    id: 'doc-10',
    fullName: 'Алексей Мейер',
    specialization: 'Онколог-радиолог',
    clinic: 'Tel Aviv Precision Center',
    experience: '10 лет практики',
    locationTags: ['Органы дыхания', 'Кости'],
    methodTags: ['Лучевая терапия', 'Протонная терапия'],
    description: 'Проводит протонную терапию сложных локализаций с навигацией по изображению.',
    photoUrl: 'https://placehold.co/160x160?text=Dr+AM',
  },
]

// Возможные значения фильтров. Их можно использовать для построения интерфейса.
export const localizationOptions = [
  'Пищеварительная система',
  'Органы дыхания',
  'Нервная система',
  'Мочеполовая система',
  'Кроветворная система',
  'Кожа',
  'Опорно-двигательная система',
  'Женская репродуктивная система',
  'Детская онкология',
]

export const methodOptions = [
  'Хирургия',
  'Химиотерапия',
  'Лучевая терапия',
  'Иммунотерапия',
  'Клеточная терапия',
  'Таргетная терапия',
  'Робот-ассистированные операции',
  'Гамма-нож',
  'Реабилитация',
  'Физиотерапия',
  'Протонная терапия',
]
