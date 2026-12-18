import { NavLink } from 'react-router-dom'

const TABS = [
  { to: '/', icon: '🏠', label: 'Inicio' },
  { to: '/vocabulario', icon: '📇', label: 'Vocabulario' },
  { to: '/hablar', icon: '💬', label: 'Hablar' },
  { to: '/escucha', icon: '🎧', label: 'Escucha' },
  { to: '/progreso', icon: '📊', label: 'Progreso' },
] as const

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Secciones">
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.to === '/'} className="bottom-nav__tab">
          <span className="bottom-nav__icon" aria-hidden="true">
            {tab.icon}
          </span>
          <span className="bottom-nav__label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
