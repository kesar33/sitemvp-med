// Страница регистрации объединяет выбор роли с соответствующей анкетой
// Комментарии помогают редакторам адаптировать тексты и блоки при необходимости
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Container from '@/components/Container'
import PatientForm from './forms/PatientForm'
import DoctorForm from './forms/DoctorForm'

type RoleValue = 'patient' | 'doctor'

type RoleOption = {
  value: RoleValue
  title: string
  subtitle: string
  intro: string
}

const defaultRole: RoleValue = 'patient'

const roleOptions: RoleOption[] = [
  {
    value: 'patient',
    title: 'Пациент',
    subtitle: 'Подготовим консультацию и лечение',
    intro:
      'Оставьте свои контакты и кратко опишите ситуацию — медицинский координатор свяжется, уточнит детали и подберёт врача.',
  },
  {
    value: 'doctor',
    title: 'Врач',
    subtitle: 'Присоединяйтесь к международной сети',
    intro:
      'Заполните анкету, чтобы пройти модерацию и подключиться к телемедицинским консультациям MedByClick.',
  },
]

const isRoleValue = (value: string | null): value is RoleValue => roleOptions.some((role) => role.value === value)

export default function Register() {
  const [searchParams, setSearchParams] = useSearchParams()
  const roleParam = searchParams.get('role')
  const activeRole = isRoleValue(roleParam) ? roleParam : defaultRole

  const activeOption = useMemo(
    () => roleOptions.find((option) => option.value === activeRole) ?? roleOptions[0],
    [activeRole],
  )

  const onSelect = (role: RoleValue) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('role', role)
      return next
    })
  }

  return (
    <section className="py-12">
      <Container>
        <div className="space-y-10">
          <header className="relative space-y-4 text-center md:text-left">
            <span className="absolute left-0 top-0 -translate-y-1/2 rounded-full bg-gray-900 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Блок 1
            </span>
            <span className="inline-flex items-center rounded-full bg-brand/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
              Регистрация
            </span>
            <h1 className="text-3xl font-semibold text-gray-900 md:text-4xl">Выберите роль и заполните анкету</h1>
            <p className="text-base text-gray-600 md:max-w-2xl">
              MedByClick соединяет пациентов и ведущих врачей из Израиля, Европы и России. На этой странице собраны анкеты для обеих сторон, чтобы процесс вступления был простым и прозрачным.
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-[320px,1fr]">
            <aside className="relative space-y-6">
              <span className="absolute left-0 top-0 -translate-y-1/2 rounded-full bg-gray-900 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                Блок 2
              </span>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">Кому нужна помощь?</h2>
                <p className="mt-2 text-sm text-gray-600">
                  От выбора роли зависит набор полей под анкету. Вы сможете переключиться на другой вариант в любой момент.
                </p>
                <div className="mt-6 space-y-3">
                  {roleOptions.map((option) => {
                    const isActive = option.value === activeRole
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onSelect(option.value)}
                        className={`w-full rounded-xl border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                          isActive
                            ? 'border-brand bg-brand/10 text-brand'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-brand/60'
                        }`}
                      >
                        <span className="block text-sm font-semibold">{option.title}</span>
                        <span className="mt-1 block text-xs text-gray-500">{option.subtitle}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-brand/20 bg-brand/5 p-6 text-sm text-gray-700">
                <h3 className="text-base font-semibold text-brand">Как работает процесс</h3>
                <ol className="mt-3 space-y-2 list-decimal pl-4">
                  <li>Отправьте анкету, указав достоверные контакты.</li>
                  <li>Координатор уточнит детали и согласует удобное время созвона.</li>
                  <li>После модерации доступ к платформе будет активирован.</li>
                </ol>
              </div>
            </aside>

            <div className="relative space-y-6">
              <span className="absolute left-0 top-0 -translate-y-1/2 rounded-full bg-gray-900 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                Блок 3
              </span>
              <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <header className="space-y-2">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {activeOption.title}: {activeOption.subtitle}
                  </h2>
                  <p className="text-sm text-gray-600">{activeOption.intro}</p>
                </header>

                <div className="mt-6">
                  {activeRole === 'patient' ? <PatientForm /> : <DoctorForm />}
                </div>
              </article>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-600">
                <p>
                  Остались вопросы? Напишите на <a className="text-brand hover:underline" href="mailto:care@medbyclick.com">care@medbyclick.com</a> — ответим в течение рабочего дня и поможем с регистрацией.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
