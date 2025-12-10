// Страница "Услуги"
// Перечислите ключевые услуги. Структуру карточек можно легко менять.
import Container from '@/components/Container'

const services = [
  { title: 'Консультации', desc: 'Первичный приём и рекомендации.' },
  { title: 'Диагностика', desc: 'Современное оборудование и методы.' },
  { title: 'Лечение', desc: 'Персонализированные планы лечения.' },
]

export default function Services() {
  return (
    <section className="py-12">
      <Container>
        <h1 className="text-2xl font-bold mb-6">Услуги</h1>
        <div className="grid gap-4 sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="bg-white border rounded-lg p-5 shadow-sm">
              <h2 className="font-semibold mb-1">{s.title}</h2>
              <p className="text-sm text-gray-700">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
