// Контейнер для выравнивания контента по центру и ограничения ширины
// Используйте для единообразной вёрстки секций
import { PropsWithChildren } from 'react'

type ContainerProps = PropsWithChildren<{
  variant?: 'default' | 'wide'
}>

export default function Container({ children, variant = 'default' }: ContainerProps) {
  const maxWidthClass = variant === 'wide' ? 'max-w-7xl' : 'max-w-6xl'

  return <div className={`mx-auto ${maxWidthClass} px-4`}>{children}</div>
}
