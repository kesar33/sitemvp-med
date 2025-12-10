// Страница 404 — если пользователь перешёл по неизвестному адресу
import { Link } from 'react-router-dom'
import Container from '@/components/Container'

export default function NotFound() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm uppercase tracking-wide text-brand">Ошибка 404</p>
          <h1 className="mt-3 text-3xl font-semibold text-gray-900">Страница не найдена</h1>
          <p className="mt-3 text-sm text-gray-600">
            Проверьте адрес или воспользуйтесь меню. Мы уже уведомили команду, чтобы добавить недостающий маршрут.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn">На главную</Link>
            <Link to="/contact" className="btn bg-gray-900 hover:bg-black">Связаться с нами</Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
