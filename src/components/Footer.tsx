// Закрывающий подвал для всех страниц
export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#02111d] via-[#052436] to-[#063549] text-white border-t border-white/8">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Левая колонка с лого и информацией - 3 колонки */}
          <div className="col-span-12 md:col-span-3">
            {/* Лого как в шапке */}
            <div className="flex items-center gap-4 mb-3">
              <img src="/logo-medbyclick.png" alt="MedByClick" className="h-14 w-14 object-contain" />
              <span className="text-xl font-semibold uppercase tracking-[0.28em] text-white">
                <span className="text-[#4ad2ff]">MED</span>
                <span className="text-[#ff874f]">BY</span>
                <span className="text-[#4ad2ff]">CLICK</span>
              </span>
            </div>

            {/* Текст-кнопки заглушки */}
            <div className="space-y-2 mb-3">
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">О компании</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Рекламодателям</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Пресс-центр</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Вакансии</a>
            </div>

            {/* Контактная информация */}
            <div className="space-y-2 mb-3">
              <div className="text-gray-300">
                <a href="tel:+88888888888" className="hover:text-white transition-colors">+888 88-888-8888</a>
              </div>
              <div className="text-gray-300">
                <a href="mailto:info@medbyclick.il" className="hover:text-white transition-colors">info@medbyclick.il</a>
              </div>
            </div>

            {/* Реквизиты */}
            <div>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Реквизиты</a>
            </div>
          </div>

          {/* MedConnect и Пациентам - 3 колонки */}
          <div className="col-span-12 md:col-span-3">
            <h4 className="text-lg font-semibold mb-4">
              <span className="text-[#4ad2ff]">Med</span>
              <span className="text-[#ff874f]">Connect</span>
            </h4>
            <div className="space-y-2 mb-6">
              <div>
                <a href="#" className="block text-[#33b5e4] hover:text-white transition-colors font-medium">Врачам</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Телемедицина</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Диагностические исследования</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Онлайн-мониторинг здоровья</a>
              </div>
            </div>

            <h4 className="text-lg font-semibold mb-4">
              <span className="text-[#33b5e4] hover:text-white transition-colors font-medium">Пациентам</span>
            </h4>
            <div className="space-y-2">
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Телемедицина</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Диагностические исследования</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Онлайн-мониторинг здоровья</a>
              </div>
            </div>
          </div>

          {/* MedEdu - 2 колонки */}
          <div className="col-span-12 md:col-span-2">
            <h4 className="text-lg font-semibold mb-4">
              <span className="text-[#4ad2ff]">Med</span>
              <span className="text-[#ff874f]">Edu</span>
            </h4>
            <div className="space-y-2">
              <div>
                <a href="#" className="block text-[#33b5e4] hover:text-white transition-colors font-medium text-sm">Цифровой образовательный кластер для врачей</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Цифровой образовательный центр</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Онлайн-курсы</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Стажировки</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Клинические симуляторы</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">DICOM-библиотеки</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">AI-ассистенты</a>
              </div>
            </div>
          </div>

          {/* Четвертый столбец с дополнительными сервисами - 2 колонки */}
          <div className="col-span-12 md:col-span-2">
            {/* MedTrials */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4">
                <span className="text-[#4ad2ff]">Med</span>
                <span className="text-[#ff874f]">Trials</span>
              </h4>
              <div className="space-y-2">
                <div>
                  <a href="#" className="block text-[#33b5e4] hover:text-white transition-colors font-medium text-sm">Доступ к клиническим испытаниям</a>
                </div>
                <div>
                  <a href="#" className="block text-gray-300 hover:text-white transition-colors">Врачам</a>
                </div>
                <div>
                  <a href="#" className="block text-gray-300 hover:text-white transition-colors">Пациентам</a>
                </div>
              </div>
            </div>

            {/* MedPharmaAccess */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4">
                <span className="text-[#4ad2ff]">Med</span>
                <span className="text-[#ff874f]">Pharma</span>
                <span className="text-[#4ad2ff]">Access</span>
              </h4>
              <div className="space-y-2">
                <div>
                  <a href="#" className="block text-[#33b5e4] hover:text-white transition-colors font-medium text-sm">Программа международного фарм-доступа</a>
                </div>
              </div>
            </div>

            {/* MedTravel */}
            <div>
              <h4 className="text-lg font-semibold mb-4">
                <span className="text-[#4ad2ff]">Med</span>
                <span className="text-[#ff874f]">Travel</span>
              </h4>
              <div className="space-y-2">
                <div>
                  <a href="#" className="block text-gray-300 hover:text-white transition-colors">Экспертное лечение за рубежом</a>
                </div>
                <div>
                  <a href="#" className="block text-gray-300 hover:text-white transition-colors">Персональное медицинское управление</a>
                </div>
              </div>
            </div>
          </div>

          {/* Пятый столбец - MedEvents - 2 колонки */}
          <div className="col-span-12 md:col-span-2">
            <h4 className="text-lg font-semibold mb-4">
              <span className="text-[#4ad2ff]">Med</span>
              <span className="text-[#ff874f]">Events</span>
            </h4>
            <div className="space-y-2">
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Выставки</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Семинары и мастер-классы</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Конференции и конгрессы</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Стриминг-сервис и онлайн-библиотека</a>
              </div>
              <div>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">Дайджест новостей медицины</a>
              </div>
            </div>
          </div>
        </div>

        {/* Копирайт */}
        <div className="mt-4 pt-4 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SiteMVP MED. Все права защищены.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
