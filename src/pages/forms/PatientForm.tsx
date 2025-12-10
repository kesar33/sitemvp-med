// Форма регистрации пациента используется на странице «Регистрация»
import { useMemo, useState } from 'react'

const channels = ['Email', 'Телефон', 'WhatsApp', 'Telegram'] as const

type ContactChannel = (typeof channels)[number]

type PatientFormData = {
  fullName: string
  email: string
  phone: string
  diagnosis: string
  preferredChannel: ContactChannel
  agreePolicy: boolean
  agreeData: boolean
}

type FormErrors = Partial<Record<keyof PatientFormData, string>>

const initialForm: PatientFormData = {
  fullName: '',
  email: '',
  phone: '',
  diagnosis: '',
  preferredChannel: 'Email',
  agreePolicy: false,
  agreeData: false,
}

export default function PatientForm() {
  const [form, setForm] = useState<PatientFormData>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  // Простая проверка email/телефона — достаточно для MVP
  const emailRegex = useMemo(() => /.+@.+\..+/, [])
  const phoneRegex = useMemo(() => /^\+?[0-9\s()-]{7,}$/u, [])

  const validate = (state: PatientFormData): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!state.fullName.trim()) nextErrors.fullName = 'Укажите ФИО полностью'
    if (!state.email.trim()) {
      nextErrors.email = 'Email обязателен'
    } else if (!emailRegex.test(state.email)) {
      nextErrors.email = 'Проверьте корректность email'
    }
    if (state.phone && !phoneRegex.test(state.phone)) {
      nextErrors.phone = 'Телефон должен содержать минимум 7 цифр'
    }
    if (!state.diagnosis.trim()) nextErrors.diagnosis = 'Расскажите коротко о запросе'
    if (!state.agreePolicy) nextErrors.agreePolicy = 'Необходимо согласие с политикой конфиденциальности'
    if (!state.agreeData) nextErrors.agreeData = 'Необходимо согласие на обработку данных'
    return nextErrors
  }

  const updateField = <K extends keyof PatientFormData>(key: K, value: PatientFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    // После интеграции с бэкендом сюда добавится запрос.
    console.info('Пациентская заявка', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <div className="space-y-4">
      {submitted && (
        <div className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          Заявка отправлена. Мы свяжемся с вами в ближайшее время.
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span>ФИО пациента *</span>
            <input
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.fullName ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              placeholder="Иванов Иван Иванович"
            />
            {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
          </label>

          <label className="grid gap-1 text-sm">
            <span>Email *</span>
            <input
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.email ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              type="email"
              placeholder="user@example.com"
            />
            {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
          </label>

          <label className="grid gap-1 text-sm">
            <span>Телефон (опционально)</span>
            <input
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              placeholder="+972 000 00 00"
            />
            {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
          </label>

          <label className="grid gap-1 text-sm">
            <span>Предпочтительный канал связи</span>
            <select
              className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
              value={form.preferredChannel}
              onChange={(event) => updateField('preferredChannel', event.target.value as ContactChannel)}
            >
              {channels.map((channel) => (
                <option key={channel} value={channel}>
                  {channel}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="grid gap-1 text-sm">
          <span>Коротко опишите проблему *</span>
          <textarea
            className={`min-h-[120px] rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.diagnosis ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
            value={form.diagnosis}
            onChange={(event) => updateField('diagnosis', event.target.value)}
            placeholder="Например: нужна консультация по выбору протокола химиотерапии"
          />
          {errors.diagnosis && <span className="text-xs text-red-500">{errors.diagnosis}</span>}
        </label>

        <div className="space-y-2 text-xs text-gray-600">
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
              Я даю согласие на обработку персональных данных в целях организации медицинской консультации
            </span>
          </label>
          {errors.agreeData && <span className="text-red-500">{errors.agreeData}</span>}
        </div>

        <button type="submit" className="btn">Отправить заявку</button>
      </form>
    </div>
  )
}
