import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Container from '@/components/Container'

const PATIENT_CREDENTIALS = {
  login: 'patient@test',
  password: 'patient123',
}

const DOCTOR_CREDENTIALS = {
  login: 'doctor@test',
  password: 'doctor123',
}

export default function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState<'patient' | 'doctor'>('patient')
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    const creds = role === 'patient' ? PATIENT_CREDENTIALS : DOCTOR_CREDENTIALS

    if (login === creds.login && password === creds.password) {
      // Сохраняем информацию о входе в sessionStorage
      sessionStorage.setItem('isLoggedIn', 'true')
      sessionStorage.setItem('userRole', role)
      navigate(role === 'patient' ? '/lk/patient' : '/lk/doctor')
      return
    }

    setError('Неверный логин или пароль')
  }

  return (
    <section className="bg-white py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">Вход в личный кабинет</h1>
          <p className="mt-1 text-sm text-gray-600">Выберите роль и введите логин и пароль.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-600">Роль</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                    role === 'patient'
                      ? 'bg-[#032031] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => setRole('patient')}
                >
                  Пациент
                </button>
                <button
                  type="button"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                    role === 'doctor'
                      ? 'bg-[#032031] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => setRole('doctor')}
                >
                  Врач
                </button>
              </div>
            </div>

            <label className="block space-y-1 text-sm">
              <span className="text-gray-700">Логин</span>
              <input
                type="text"
                value={login}
                onChange={(event) => setLogin(event.target.value)}
                className="h-10 w-full rounded-full border border-gray-300 px-3 text-sm text-gray-900 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                placeholder="например: patient@test"
              />
            </label>

            <label className="block space-y-1 text-sm">
              <span className="text-gray-700">Пароль</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-10 w-full rounded-full border border-gray-300 px-3 text-sm text-gray-900 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                placeholder="••••••••"
              />
            </label>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#ff9d57] px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-[0_12px_32px_-18px_rgba(255,157,87,0.9)] transition hover:bg-gray-300"
            >
              Войти
            </button>

            <div className="mt-3 space-y-1 text-xs text-gray-500">
              <p>Тестовый аккаунт пациента: <span className="font-mono">patient@test / patient123</span></p>
              <p>Тестовый аккаунт врача: <span className="font-mono">doctor@test / doctor123</span></p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  )
}
