// Форма регистрации врача соответствует структуре стартовой анкеты
import { useMemo, useState } from 'react'

const countryOptions = [
  { value: 'israel', label: 'Израиль' },
  { value: 'germany', label: 'Германия' },
  { value: 'russia', label: 'Россия' },
  { value: 'switzerland', label: 'Швейцария' },
] as const

type CountryValue = (typeof countryOptions)[number]['value']

type DoctorFormData = {
  fullName: string
  specialization: string
  phone: string
  email: string
  countries: CountryValue[]
  licenseNumber: string
  licenseFileName: string
  egiszId: string
  diplomaFileName: string
  agreeData: boolean
  agreeMarketing: boolean
}

type FormErrors = Partial<Record<keyof DoctorFormData, string>> & { countries?: string }

const initialForm: DoctorFormData = {
  fullName: '',
  specialization: '',
  phone: '',
  email: '',
  countries: [],
  licenseNumber: '',
  licenseFileName: '',
  egiszId: '',
  diplomaFileName: '',
  agreeData: false,
  agreeMarketing: false,
}

export default function DoctorForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [formResetKey, setFormResetKey] = useState(0)

  const emailRegex = useMemo(() => /.+@.+\..+/, [])
  const phoneRegex = useMemo(() => /^\+?[0-9\s()-]{7,}$/u, [])

  const toggleCountry = (value: CountryValue) => {
    setForm((prev) => {
      const nextCountries = prev.countries.includes(value)
        ? prev.countries.filter((item) => item !== value)
        : [...prev.countries, value]
      return { ...prev, countries: nextCountries }
    })
    setErrors((prev) => ({ ...prev, countries: undefined }))
  }

  const updateField = <K extends keyof DoctorFormData>(key: K, value: DoctorFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = (state: DoctorFormData): FormErrors => {
    const nextErrors: FormErrors = {}

    if (!state.fullName.trim()) nextErrors.fullName = 'Укажите ФИО полностью'
    if (!state.specialization.trim()) nextErrors.specialization = 'Укажите специализацию'
    if (!state.phone.trim()) nextErrors.phone = 'Телефон обязателен'
    else if (!phoneRegex.test(state.phone)) nextErrors.phone = 'Введите телефон в международном формате'
    if (!state.email.trim()) nextErrors.email = 'Email обязателен'
    else if (!emailRegex.test(state.email)) nextErrors.email = 'Проверьте корректность email'
    if (state.countries.length === 0) nextErrors.countries = 'Отметьте хотя бы одну страну'

    if (state.countries.includes('israel')) {
      if (!state.licenseNumber.trim()) nextErrors.licenseNumber = 'Номер лицензии обязателен'
      if (!state.licenseFileName) nextErrors.licenseFileName = 'Приложите скан-копию'
    }

    if (state.countries.includes('russia')) {
      if (!state.egiszId.trim()) nextErrors.egiszId = 'Укажите регистрационный номер в ЕГИСЗ'
      if (!state.diplomaFileName) nextErrors.diplomaFileName = 'Приложите файл диплома'
    }

    if (!state.agreeData) nextErrors.agreeData = 'Необходимо согласие на обработку данных'

    return nextErrors
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    console.info('Регистрация врача', form)
    setSubmitted(true)
    setForm(initialForm)
    setFormResetKey((prev) => prev + 1)
  }

  return (
    <div className="space-y-4">
      {submitted && (
        <div className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          Анкета отправлена. Координатор MedByClick свяжется в течение рабочего дня.
        </div>
      )}

      <form key={formResetKey} onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span>Фамилия, имя (отчество) *</span>
            <input
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.fullName ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              placeholder="Доктор Имя Фамилия"
            />
            {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
          </label>

          <label className="grid gap-1 text-sm">
            <span>Специализация *</span>
            <input
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.specialization ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.specialization}
              onChange={(event) => updateField('specialization', event.target.value)}
              placeholder="Онкология, кардиология и т.п."
            />
            {errors.specialization && <span className="text-xs text-red-500">{errors.specialization}</span>}
          </label>

          <label className="grid gap-1 text-sm">
            <span>Телефон *</span>
            <input
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              placeholder="+972 000 00 00"
            />
            {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
          </label>

          <label className="grid gap-1 text-sm">
            <span>Адрес электронной почты *</span>
            <input
              type="email"
              className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.email ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="doctor@example.com"
            />
            {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
          </label>
        </div>

        <div>
          <span className="text-sm font-medium text-gray-700">География практики *</span>
          <p className="mt-1 text-xs text-gray-500">Давайте сразу покажем международный потенциал</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {countryOptions.map((country) => (
              <label key={country.value} className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.countries.includes(country.value)}
                  onChange={() => toggleCountry(country.value)}
                  className="mt-1"
                />
                <span>{country.label}</span>
              </label>
            ))}
          </div>
          {errors.countries && <span className="mt-2 block text-xs text-red-500">{errors.countries}</span>}
        </div>

        {form.countries.includes('israel') && (
          <div className="space-y-4 rounded-xl border border-brand/30 bg-brand/5 p-4">
            <h3 className="text-sm font-semibold text-brand">Если Израиль</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1 text-sm">
                <span>Номер лицензии *</span>
                <input
                  className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.licenseNumber ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                  value={form.licenseNumber}
                  onChange={(event) => updateField('licenseNumber', event.target.value)}
                  placeholder="123456/2025"
                />
                {errors.licenseNumber && <span className="text-xs text-red-500">{errors.licenseNumber}</span>}
              </label>

              <label className="grid gap-1 text-sm">
                <span>Скан-копия лицензии *</span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    updateField('licenseFileName', file ? file.name : '')
                  }}
                  className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.licenseFileName ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                />
                <span className="text-xs text-gray-500">{form.licenseFileName || 'Файл: не выбран'}</span>
                {errors.licenseFileName && <span className="text-xs text-red-500">{errors.licenseFileName}</span>}
              </label>
            </div>
          </div>
        )}

        {form.countries.includes('russia') && (
          <div className="space-y-4 rounded-xl border border-brand/30 bg-brand/5 p-4">
            <h3 className="text-sm font-semibold text-brand">Если Россия</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1 text-sm">
                <span>Регистрация через ЕГИСЗ *</span>
                <input
                  className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.egiszId ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                  value={form.egiszId}
                  onChange={(event) => updateField('egiszId', event.target.value)}
                  placeholder="ID или ссылка"
                />
                {errors.egiszId && <span className="text-xs text-red-500">{errors.egiszId}</span>}
              </label>

              <label className="grid gap-1 text-sm">
                <span>Диплом *</span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    updateField('diplomaFileName', file ? file.name : '')
                  }}
                  className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${errors.diplomaFileName ? 'border-red-300 focus:ring-red-300' : 'border-gray-300 focus:ring-brand'}`}
                />
                <span className="text-xs text-gray-500">{form.diplomaFileName || 'Файл: не выбран'}</span>
                {errors.diplomaFileName && <span className="text-xs text-red-500">{errors.diplomaFileName}</span>}
              </label>
            </div>
          </div>
        )}

        <div className="space-y-2 text-xs text-gray-600">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={form.agreeData}
              onChange={(event) => updateField('agreeData', event.target.checked)}
              className="mt-1"
            />
            <span>Чек-бокс согласие на обработку персональных данных *</span>
          </label>
          {errors.agreeData && <span className="text-red-500">{errors.agreeData}</span>}

          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={form.agreeMarketing}
              onChange={(event) => updateField('agreeMarketing', event.target.checked)}
              className="mt-1"
            />
            <span>Чек-бокс согласие на получение информационных сообщений</span>
          </label>
        </div>

        <button type="submit" className="btn">Отправить анкету</button>
      </form>
    </div>
  )
}
