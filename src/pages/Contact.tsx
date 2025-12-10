// Страница "Контакты" переносит ключевые быстрые каналы связи, а также форму обратной связи
// Комментарии подсказывают, как подключить реальное API или изменить поля.
import { useMemo, useState, useEffect } from 'react'
import Container from '@/components/Container'

type ContactFormState = {
  fullName: string
  email: string
  phone: string
  preferredTime: string
  message: string
  agreePolicy: boolean
  agreeData: boolean
}

type FormErrors = Partial<Record<keyof ContactFormState, string>>

const initialState: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  preferredTime: '',
  message: '',
  agreePolicy: false,
  agreeData: false,
}

export default function Contact() {
  // Гарантируем открытие страницы сверху
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState<ContactFormState>(initialState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  const emailRegex = useMemo(() => /.+@.+\..+/, [])
  const phoneRegex = useMemo(() => /^\+?[0-9\s()-]{7,}$/u, [])

  const validate = (state: ContactFormState): FormErrors => {
    const next: FormErrors = {}
    if (!state.fullName.trim()) next.fullName = 'Укажите имя и фамилию'
    if (!state.email.trim()) next.email = 'Email обязателен'
    else if (!emailRegex.test(state.email)) next.email = 'Проверьте формат email'
    if (state.phone && !phoneRegex.test(state.phone)) next.phone = 'Введите телефон в международном формате'
    if (!state.message.trim()) next.message = 'Опишите суть обращения'
    if (!state.agreePolicy) next.agreePolicy = 'Нужно согласие с политикой конфиденциальности'
    if (!state.agreeData) next.agreeData = 'Нужно согласие на обработку данных'
    return next
  }

  const updateField = <K extends keyof ContactFormState>(key: K, value: ContactFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    console.info('Контактная форма', form)
    setSent(true)
    setForm(initialState)
  }

  return (
    <section className="py-12 bg-gray-200">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl font-semibold text-[#1a5363]">Свяжитесь с нами</h1>
              <p className="text-lg text-[#454f4e]">
                Укажите удобный канал связи и кратко опишите запрос. Координатор MedByClick ответит в течение 20 минут.
              </p>
            </header>

            <div className="rounded-lg border border-cyan-400 bg-white p-4 shadow-sm mt-6 shadow-cyan-400/80 shadow-lg drop-shadow-md">
              <p className="text-lg font-semibold bg-gradient-to-r from-orange-500 to-[#0ea5e9] bg-clip-text text-transparent">Быстрые контакты</p>
              <ul className="mt-2 space-y-1 text-lg text-gray-600">
                <li>📞 Телефон: <a className="text-brand hover:underline" href="tel:+9721234567">+972 123 4567</a></li>
                <li>✉️ Email: <a className="text-brand hover:underline" href="mailto:hello@medbyclick.com">hello@medbyclick.com</a></li>
                <li>💬 Telegram: <a className="text-brand hover:underline" href="https://t.me/medbyclick" target="_blank" rel="noreferrer">@medbyclick</a></li>
                <li>💬 WhatsApp: <a className="text-brand hover:underline" href="https://wa.me/9721234567" target="_blank" rel="noreferrer">wa.me/9721234567</a></li>
              </ul>
              <p className="mt-2 text-base text-gray-500">
                Линия поддержки работает ежедневно с 09:00 до 21:00 (GMT+3). В нерабочее время оставьте сообщение — мы ответим в ближайший рабочий слот.
              </p>
            </div>

            <div className="rounded-lg border border-brand/30 bg-brand/5 p-6 pb-[14px] text-sm text-gray-600 mt-8" style={{backgroundImage: 'url(/backformban.png)', backgroundSize: '101%', backgroundPosition: 'center'}}>
              <div className="inline-block rounded-full border-2 border-orange-500 bg-orange-50 px-3 py-1 mb-1">
                <p className="font-semibold text-orange-500 text-base">Чем мы можем помочь</p>
              </div>
              <ul className="mt-2 space-y-1 text-base">
                <li>• Организация телемедицинской консультации<br/>и подбор врачей.</li>
                <li>• Подключение к программам дистанционного<br/>мониторинга здоровья.</li>
                <li>• Сопровождение при подготовке документов<br/>и поездке в клинику.</li>
              </ul>
            </div>
          </div>

          <div>
            {sent && (
              <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                Заявка отправлена (симуляция). Детали выведены в консоль браузера.
              </div>
            )}

            <form
              onSubmit={onSubmit}
              className="space-y-3 rounded-lg border-2 border-gray-300 bg-white p-4 shadow-sm"
            >
              <label className="grid gap-1 text-sm">
                <span>Имя и фамилия *</span>
                <input
                  className={`rounded-md border px-3 py-3 focus:outline-none focus:ring-2 ${errors.fullName ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                  value={form.fullName}
                  onChange={(event) => updateField('fullName', event.target.value)}
                  placeholder="Иван Петров"
                />
                {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
              </label>

              <label className="grid gap-1 text-sm">
                <span>Email *</span>
                <input
                  type="email"
                  className={`rounded-md border px-3 py-3 focus:outline-none focus:ring-2 ${errors.email ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="user@example.com"
                />
                {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
              </label>

              <label className="grid gap-1 text-sm">
                <span>Телефон (необязательно)</span>
                <input
                  className={`rounded-md border px-3 py-3 focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  placeholder="+972 000 00 00"
                />
                {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
              </label>

              <label className="grid gap-1 text-sm">
                <span>Удобное время связи</span>
                <input
                  value={form.preferredTime}
                  onChange={(event) => updateField('preferredTime', event.target.value)}
                  placeholder="Например: сегодня после 18:00 (GMT+3)"
                  className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </label>

              <label className="grid gap-1 text-sm">
                <span>Сообщение *</span>
                <textarea
                  className={`min-h-[140px] rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.message ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  placeholder="Кратко опишите проблему или вопрос"
                />
                {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
              </label>

              <div className="space-y-2 text-sm text-gray-600">
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={form.agreePolicy}
                    onChange={(event) => updateField('agreePolicy', event.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    Я согласен с <a href="#" className="text-brand hover:underline">политикой конфиденциальности</a> MedByClick
                  </span>
                </label>
                {errors.agreePolicy && <span className="text-red-500">{errors.agreePolicy}</span>}

                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={form.agreeData}
                    onChange={(event) => updateField('agreeData', event.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    Я даю согласие на обработку персональных данных в целях организации консультации
                  </span>
                </label>
                {errors.agreeData && <span className="text-red-500">{errors.agreeData}</span>}
              </div>

              <button className="btn w-max" type="submit">Отправить сообщение</button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}
