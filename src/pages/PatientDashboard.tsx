import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Container from '@/components/Container'

type MenuItem = 'Календарь событий' | 'Загрузить документы' | 'Прием лекарств' | 'Назначения/рекомендации' | 'Результаты исследований' | 'Сообщения' | 'Финансы и оплаты' | 'Запись к врачу' | 'Служба поддержки'

type Chat = {
  id: string
  name: string
  lastMessage: string
  time: string
  unreadCount: number
  messages: Array<{
    id: string
    text: string
    time: string
    isOwn: boolean
  }>
}

export default function PatientDashboard() {
  const [activeMenuItem, setActiveMenuItem] = useState<MenuItem>('Календарь событий')
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [chats, setChats] = useState<Chat[]>([
    {
      id: 'medbyclick',
      name: 'MedByClick',
      lastMessage: 'Добро пожаловать в MedByClick! Мы рады помочь вам с любыми вопросами.',
      time: '10:00',
      unreadCount: 1,
      messages: [
        {
          id: '1',
          text: 'Добро пожаловать в MedByClick! Мы рады помочь вам с любыми вопросами о наших медицинских услугах.',
          time: '10:00',
          isOwn: false
        }
      ]
    },
    {
      id: 'doctor',
      name: 'Сергей Боткин',
      lastMessage: 'Здравствуйте! Результаты ваших анализов готовы.',
      time: '10:30',
      unreadCount: 2,
      messages: [
        {
          id: '1',
          text: 'Здравствуйте! Результаты ваших анализов готовы.',
          time: '10:30',
          isOwn: false
        },
        {
          id: '2',
          text: 'Общий анализ крови в норме, но стоит обратить внимание на уровень витамина D.',
          time: '10:31',
          isOwn: false
        }
      ]
    },
    {
      id: 'pharmacy',
      name: 'Аптека "Здоровье"',
      lastMessage: 'Ваш заказ готов к выдаче',
      time: 'Вчера',
      unreadCount: 1,
      messages: [
        {
          id: '1',
          text: 'Ваш заказ готов к выдаче',
          time: 'Вчера',
          isOwn: false
        }
      ]
    }
  ])

  const handleChatClick = (chatId: string) => {
    setSelectedChatId(chatId)
    // Сбрасываем счетчик непрочитанных сообщений для выбранного чата
    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === chatId 
          ? { ...chat, unreadCount: 0 }
          : chat
      )
    )
  }

  const getTotalUnreadCount = () => {
    return chats.reduce((total, chat) => total + chat.unreadCount, 0)
  }

  const selectedChat = selectedChatId ? chats.find(chat => chat.id === selectedChatId) : null
  const navigate = useNavigate()

  const handleLogout = () => {
    // Очищаем sessionStorage
    sessionStorage.removeItem('isLoggedIn')
    sessionStorage.removeItem('userRole')
    // Переходим на главную страницу
    navigate('/')
  }

  return (
    <div className="dashboard-page bg-gradient-to-b from-[#cfe2e5] via-[#d0e5e8] to-[#cfe2e5] pb-10">
      {/* Верхняя полоса с логотипом и профилем пациента */}
      <section className="border-b border-white/8 bg-gradient-to-r from-[#02111d] via-[#052436] to-[#063549] py-4">
        <Container>
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img 
                src="/logo-medbyclick.png" 
                alt="MedByClick" 
                className="h-16 w-16 object-contain"
              />
              <div>
                <div className="text-2xl font-semibold tracking-[0.16em] text-white">
                  <span className="text-[#4ad2ff]">MED</span>
                  <span className="text-[#ff874f]">BY</span>
                  <span className="text-[#4ad2ff]">CLICK</span>
                </div>
                <p className="mt-1 text-xs text-white/70">Цифровая связь. Человеческая забота</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-4 rounded-2xl bg-cyan-100/50 backdrop-blur-sm px-6 py-2.5 border border-cyan-200/40 shadow-[0_8px_32px_-16px_rgba(0,0,0,0.3)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3fafc] text-sm font-semibold text-[#009ba0]">
                  П
                </div>
                <div className="space-y-0.5 text-right text-xs">
                  <div className="font-semibold text-[#073040]">Толстой Лев Николаевич</div>
                  <div className="text-sm text-pink-50 font-semibold">Баланс: 777 777,77 ₽</div>
                </div>
              </div>
              
              {/* Поисковое окно */}
              <div className="flex items-center gap-3 rounded-xl bg-cyan-100/50 backdrop-blur-sm px-4 py-1.5 border border-cyan-200/40 shadow-[0_4px_16px_-8px_rgba(0,0,0,0.2)]">
                <input 
                  type="text"
                  placeholder="Поиск..."
                  className="flex-1 bg-transparent text-sm text-[#073040] placeholder:text-[#073040] placeholder:font-medium outline-none"
                />
                <button 
                  type="button"
                  onClick={() => console.log('Поиск')}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#009ba0] text-white hover:bg-[#008a87] transition-colors cursor-pointer"
                  aria-label="Поиск"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <div className="mt-5 grid gap-6 lg:grid-cols-[260px,1fr]">
          {/* Левое вертикальное меню */}
          <aside className="space-y-2">
            <PatientMenuItem label="Календарь событий" badge={0} isActive={activeMenuItem === 'Календарь событий'} onClick={() => setActiveMenuItem('Календарь событий')} />
            <PatientMenuItem label="Загрузить документы" badge={0} isActive={activeMenuItem === 'Загрузить документы'} onClick={() => setActiveMenuItem('Загрузить документы')} />
            <PatientMenuItem label="Прием лекарств" badge={0} isActive={activeMenuItem === 'Прием лекарств'} onClick={() => setActiveMenuItem('Прием лекарств')} />
            <PatientMenuItem label="Назначения/рекомендации" badge={0} isActive={activeMenuItem === 'Назначения/рекомендации'} onClick={() => setActiveMenuItem('Назначения/рекомендации')} />
            <PatientMenuItem label="Результаты исследований" badge={0} isActive={activeMenuItem === 'Результаты исследований'} onClick={() => setActiveMenuItem('Результаты исследований')} />
            <PatientMenuItem label="Сообщения" badge={getTotalUnreadCount()} isActive={activeMenuItem === 'Сообщения'} onClick={() => setActiveMenuItem('Сообщения')} />
            <PatientMenuItem label="Финансы и оплаты" badge={0} isActive={activeMenuItem === 'Финансы и оплаты'} onClick={() => setActiveMenuItem('Финансы и оплаты')} />
            <PatientMenuItem label="Запись к врачу" badge={0} isActive={activeMenuItem === 'Запись к врачу'} onClick={() => setActiveMenuItem('Запись к врачу')} />
            <PatientMenuItem label="Служба поддержки" badge={0} isActive={activeMenuItem === 'Служба поддержки'} onClick={() => setActiveMenuItem('Служба поддержки')} />
            
            {/* Ссылка на главную страницу */}
            <Link 
              to="/" 
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-[12px] font-semibold bg-white text-[#07485a] hover:bg-[#e0f2f6] shadow-sm transition"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Главная</span>
            </Link>
          </aside>

          {/* Правая основная область */}
          <div className="space-y-4">
            {activeMenuItem === 'Календарь событий' && (
              <>
                {/* Верхние карточки действий */}
                <div className="grid gap-3 md:grid-cols-3">
                  <button onClick={() => console.log('Найти врача')}>
                    <TopActionCard title="Найти врача" customBackground="url(/LCfon1.png)" />
                  </button>
                  <button onClick={() => console.log('Заказать лекарство')}>
                    <TopActionCard title="Заказать<br/>лекарство" customBackground="url(/LCfon2.png)" />
                  </button>
                  <button onClick={() => console.log('Записаться к врачу')}>
                    <TopActionCard title="Записаться<br/>к врачу" customBackground="url(/LCfon3.png)" />
                  </button>
                </div>

                {/* Блок активных назначений/диагностики */}
                <div className="grid gap-3 md:grid-cols-3">
                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-500/30 via-amber-400/30 to-cyan-400/30 p-[2px] overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 20px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/15 via-amber-400/15 to-cyan-400/15" />
                    <div className="relative rounded-2xl bg-white/50 p-4 text-black">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/30" />
                      <div className="relative z-10">
                        <div className="text-lg uppercase tracking-wide font-bold bg-gradient-to-r from-orange-500 to-cyan-400 bg-clip-text text-transparent">Онлайн-консультация</div>
                        <div className="mt-2 inline-flex items-center rounded-full bg-gray-600/15 px-3 py-1 text-sm font-semibold text-[#1c5260] whitespace-nowrap">
                        <span>29.02.2026</span>
                        <span className="mx-1 h-4 w-0.5 bg-[#1c5260]"></span>
                        <span>14:00</span>
                      </div>
                        <div className="mt-3 text-sm font-semibold">Сергей Боткин</div>
                        <div className="text-xs opacity-90">Врач-терапевт</div>
                        <div className="mt-4 flex gap-2 text-[11px]">
                          <button className="rounded-full bg-[#f66c12] px-3 py-1 font-semibold text-white shadow-sm" type="button">
                            Изменить/отменить
                          </button>
                          <button className="rounded-full bg-[#5db6c6] px-3 py-1 font-semibold text-white" type="button">
                            Внести в календарь
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>

                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-500/20 via-amber-400/20 to-cyan-400/20 p-px overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 15px -3px rgba(251, 146, 60, 0.2), 0 0 30px -5px rgba(34, 211, 238, 0.15)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-amber-400/10 to-cyan-400/10" />
                    <div className="relative rounded-2xl bg-white/50 p-4 text-black h-full">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/20" />
                      <div className="relative z-10">
                        <div className="text-lg uppercase tracking-wide font-bold bg-gradient-to-r from-orange-500 to-cyan-400 bg-clip-text text-transparent">Прием лекарства</div>
                        <div className="mt-2 inline-block rounded-full bg-gray-600/15 px-3 py-1 text-sm text-[#1c5260] whitespace-nowrap">01.01.2026 - 10.01.2026</div>
                        <div className="mt-2 text-sm font-semibold">Витамин D</div>
                        <div className="text-[11px] leading-snug opacity-90">1000 МЕ/1 раз в день/до еды</div>
                        <div className="mt-4 flex gap-2 text-[11px]">
                          <button className="rounded-full bg-[#f66c12] px-3 py-1 font-semibold text-white shadow-sm" type="button">
                            Уточнить назначение
                          </button>
                          <button className="rounded-full bg-[#5db6c6] px-3 py-1 font-semibold text-white" type="button">
                            Внести в календарь
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>

                  <article className="group relative rounded-2xl bg-gradient-to-br from-orange-500/30 via-amber-400/30 to-cyan-400/30 p-[2px] overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 20px -3px rgba(251, 146, 60, 0.3), 0 0 40px -5px rgba(34, 211, 238, 0.25)'}}>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/15 via-amber-400/15 to-cyan-400/15" />
                    <div className="relative rounded-2xl bg-white/50 p-4 text-black h-full">
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400/30" />
                      <div className="relative z-10">
                        <div className="text-lg uppercase tracking-wide font-bold bg-gradient-to-r from-orange-500 to-cyan-400 bg-clip-text text-transparent">Диагностика</div>
                        <div className="mt-2 inline-block rounded-full bg-gray-600/15 px-3 py-1 text-sm text-[#1c5260] whitespace-nowrap">до 28.02.2026</div>
                        <div className="mt-3 text-sm font-semibold">Общий анализ крови</div>
                        <div className="mt-4 flex gap-2 text-[11px]">
                          <button className="rounded-full bg-[#f66c12] px-3 py-1 font-semibold text-white shadow-sm" type="button">
                            Уточнить назначение
                          </button>
                          <button className="rounded-full bg-[#5db6c6] px-3 py-1 font-semibold text-white" type="button">
                            Внести в календарь
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>

                {/* Блок для фона-картинки */}
                <div className="grid gap-3 md:grid-cols-1">
                  <div 
                    className="relative rounded-xl shadow-md overflow-hidden"
                    style={{
                      backgroundImage: 'url(/LCbaner.png)',
                      backgroundSize: '100% auto',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      width: '100%',
                      minHeight: '160px'
                    }}
                  >
                    {/* Кнопка в левом нижнем углу */}
                    <button
                      type="button"
                      className="absolute bottom-4 left-2 rounded-full bg-orange-500 px-6 py-1 text-white font-semibold text-sm shadow-md hover:bg-orange-600 transition-colors"
                    >
                      Записаться на прием
                    </button>
                  </div>
                </div>

                {/* Нижний баннер */}
                <div className="mt-2 relative rounded-xl shadow-md overflow-hidden" style={{ height: '180px' }}>
                  <div 
                    style={{
                      backgroundImage: 'url(/lcsberban.png)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center bottom',
                      backgroundRepeat: 'no-repeat',
                      width: '100%',
                      height: '100%'
                    }}
                  />
                  {/* Текст в верхнем правом углу */}
                  <p className="absolute top-4 right-10 text-blue-800 text-base font-semibold">
                    Партнерские программы  MedByClick
                  </p>
                </div>
              </>
            )}

            {activeMenuItem === 'Загрузить документы' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Загрузить документы</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}

            {activeMenuItem === 'Прием лекарств' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Прием лекарств</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}

            {activeMenuItem === 'Назначения/рекомендации' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Назначения/рекомендации</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}

            {activeMenuItem === 'Результаты исследований' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Результаты исследований</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}

            {activeMenuItem === 'Сообщения' && (
              <div className="bg-white/50 rounded-2xl p-4 h-[600px] border border-gray-400/70">
                <div className="flex h-full gap-4">
                  {/* Левая колонка - список чатов (1/3) */}
                  <div className="w-1/3 bg-white/30 rounded-lg p-3 overflow-hidden border border-gray-400/60">
                    <h3 className="text-sm font-semibold text-[#07485a] mb-3">Чаты</h3>
                    <div className="h-full flex flex-col space-y-1">
                      {chats.map((chat) => (
                        <button
                          key={chat.id}
                          type="button"
                          onClick={() => handleChatClick(chat.id)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-[12px] font-semibold shadow-sm transition ${
                            selectedChatId === chat.id 
                              ? 'bg-[#00b5b1] text-white' 
                              : 'bg-gray-300 text-[#07485a] hover:bg-gray-400'
                          }`}
                        >
                          <span>{chat.name}</span>
                          {chat.unreadCount > 0 ? (
                            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] bg-[#f78b2f] text-white">
                              {chat.unreadCount}
                            </span>
                          ) : (
                            <span className="text-xs opacity-70">{chat.time}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Разделительная полоса */}
                  <div className="w-px bg-gray-400/80"></div>
                  
                  {/* Правая часть - окно чата (2/3) */}
                  <div className="w-2/3 bg-white/30 rounded-lg p-4 flex flex-col border border-gray-400/60">
                    {selectedChat ? (
                      <>
                        <div className="border-b border-gray-400/70 pb-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`h-10 w-10 flex items-center justify-center rounded-2xl overflow-hidden ${
                              selectedChat.id === 'medbyclick' ? 'bg-white shadow-md' : 'bg-[#00a39f] text-white'
                            }`}>
                              {selectedChat.id === 'medbyclick' ? (
                                <img 
                                  src="/logo-medbyclick.png" 
                                  alt="MedByClick" 
                                  className="h-8 w-8 object-contain"
                                />
                              ) : (
                                <span className="text-lg font-bold text-white">
                                  {selectedChat.name.charAt(0)}
                                </span>
                              )}
                            </div>
                            <div>
                              <div className="font-semibold text-[#07485a]">{selectedChat.name}</div>
                              <div className="text-xs text-[#54727f]">
                                {selectedChat.id === 'medbyclick' ? 'Служба поддержки' : 
                                 selectedChat.id === 'doctor' ? 'Врач-терапевт' : 'Аптека'}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto space-y-3">
                          {selectedChat.messages.map((message) => (
                            <div key={message.id} className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}>
                              <div className={`rounded-lg p-3 max-w-[70%] border border-gray-400/70 ${
                                message.isOwn 
                                  ? 'bg-[#00a39f]/20 text-[#07485a]' 
                                  : 'bg-white/60 text-[#07485a]'
                              }`}>
                                <div className="text-sm">{message.text}</div>
                                <div className="text-xs text-[#54727f] mt-1">{message.time}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="border-t border-gray-400/70 pt-3 mt-4">
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="Введите сообщение..." 
                              className="flex-1 bg-white/40 rounded-lg px-3 py-2 text-sm text-[#07485a] placeholder-[#54727f] border border-gray-400/70 focus:outline-none focus:border-[#00a39f]/50" 
                            />
                            <button className="bg-[#00a39f] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#008a87] transition-colors border border-gray-400/50">
                              Отправить
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      // Пустое состояние когда чат не выбран
                      <div className="flex-1 flex items-center justify-center text-center">
                        <div className="space-y-4">
                          <div className="w-16 h-16 mx-auto bg-gray-200/50 rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          </div>
                          <div className="text-gray-500">
                            <p className="text-lg font-medium">Выберите чат</p>
                            <p className="text-sm">Выберите чат из списка слева для начала общения</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeMenuItem === 'Финансы и оплаты' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Финансы и оплаты</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}

            {activeMenuItem === 'Запись к врачу' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Запись к врачу</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}

            {activeMenuItem === 'Служба поддержки' && (
              <div className="bg-white/50 rounded-2xl p-8 text-center">
                <h2 className="text-xl font-semibold text-[#07485a] mb-4">Служба поддержки</h2>
                <p className="text-[#54727f]">Раздел в разработке...</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  )
}

type PatientMenuItemProps = {
  label: string
  badge?: number
  isActive?: boolean
  onClick?: () => void
}

function PatientMenuItem({ label, badge = 0, isActive = false, onClick }: PatientMenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12px] font-semibold shadow-sm transition ${
        isActive 
          ? 'bg-[#00b5b1] text-white' 
          : 'bg-white text-[#07485a] hover:bg-[#e0f2f6]'
      }`}
    >
      <span>{label}</span>
      {badge > 0 ? (
        <span className={`flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] ${
          isActive ? 'bg-white text-[#00b5b1]' : 'bg-[#f78b2f] text-white'
        }`}>
          {badge}
        </span>
      ) : null}
    </button>
  )
}

type TopActionCardProps = {
  title: string
  useLCfon1?: boolean
  customBackground?: string
  fontSize?: string
}

function TopActionCard({ title, useLCfon1, customBackground, fontSize }: TopActionCardProps) {
  // Определяем фон для каждой кнопки
  const getBackgroundImage = (title: string, useLCfon1?: boolean, customBackground?: string) => {
    if (customBackground) return customBackground  // независимый фон имеет приоритет
    if (useLCfon1) return 'url(/LCfon1.png)'  // третья кнопка
    if (title.includes('лекарство')) return 'url(/LCfon2.png)'
    if (title.includes('Записаться')) return 'url(/LCfon3.png)'
    return 'none'
  }

  const bgImage = getBackgroundImage(title, useLCfon1, customBackground)
  const textStyle = fontSize ? { fontSize } : {}

  return (
    <article className="group relative rounded-2xl bg-gradient-to-br from-cyan-300/30 via-blue-300/30 to-cyan-400/30 p-[2px] overflow-hidden shadow-lg transition-all duration-300" style={{boxShadow: '0 0 20px -3px rgba(34, 211, 238, 0.4), 0 0 40px -5px rgba(147, 197, 253, 0.3)'}}>
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-300/15 via-blue-300/15 to-cyan-400/15" />
      <div className="relative h-24 rounded-2xl bg-white p-4">
        <div className="absolute inset-0 rounded-2xl border border-cyan-400/30" />
        
        {/* Фон - независимый от текста, прижат к правому краю */}
        <div 
          className="absolute right-0 top-0 bottom-0 w-40"
          style={{
            backgroundImage: bgImage,
            backgroundSize: 'contain',
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat',
            imageRendering: 'crisp-edges'
          }}
        />
        
        {/* Текст - независимый от фона */}
        {title && (
          <div 
            className="text-left font-semibold text-[#07485a] relative z-10 absolute left-4 right-40"
            style={{ fontSize: fontSize || '26px', top: title.includes('Найти врача') ? '10px' : '-5px' }}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        )}
      </div>
    </article>
  )
}
