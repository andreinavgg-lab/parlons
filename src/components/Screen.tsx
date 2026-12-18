import type { ReactNode } from 'react'
import { useOnline } from '../platform/useOnline'

interface ScreenProps {
  /** Short French line above the title, set in italics like a notebook heading. */
  kicker_fr: string
  title: string
  action?: ReactNode
  children: ReactNode
}

export function Screen({ kicker_fr, title, action, children }: ScreenProps) {
  const online = useOnline()
  return (
    <main className="screen">
      <header className="screen__header">
        <div>
          <p className="screen__kicker" lang="fr">
            {kicker_fr}
          </p>
          <h1 className="screen__title">{title}</h1>
        </div>
        <div className="screen__actions">
          {!online && (
            <span className="chip chip--offline" role="status">
              <span aria-hidden="true">📴</span> Sin conexión
            </span>
          )}
          {action}
        </div>
      </header>
      {children}
    </main>
  )
}
