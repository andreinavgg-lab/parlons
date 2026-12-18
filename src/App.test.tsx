import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import scenarios from '../content/scenarios.json'
import { AppRoutes } from './App'

function renderAt(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('App shell', () => {
  it('shows the 5 bottom tabs in order', () => {
    renderAt()
    const nav = screen.getByRole('navigation', { name: 'Secciones' })
    const labels = within(nav)
      .getAllByRole('link')
      .map((a) => a.textContent?.replace(/\p{Extended_Pictographic}/gu, '').trim())
    expect(labels).toEqual(['Inicio', 'Vocabulario', 'Hablar', 'Escucha', 'Progreso'])
  })

  it('navigates between tabs and marks the current one', async () => {
    const user = userEvent.setup()
    renderAt()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tu cuaderno de hoy')

    await user.click(screen.getByRole('link', { name: /Hablar/ }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hablar')
    expect(screen.getByRole('link', { name: /Hablar/ })).toHaveAttribute('aria-current', 'page')
  })

  it('lists the 7 scenarios from /content', () => {
    renderAt('/hablar')
    expect(scenarios).toHaveLength(7)
    for (const s of scenarios) expect(screen.getByText(s.title_es)).toBeInTheDocument()
  })

  it('always shows the "orientativa" notice on the listening screen', () => {
    renderAt('/escucha')
    expect(screen.getByText(/Puntuación orientativa: el navegador reconoce palabras, no sonidos\./)).toBeInTheDocument()
  })

  it('warns in settings that Chrome sends audio to Google', () => {
    renderAt('/ajustes')
    expect(screen.getByText(/servidores de Google/)).toBeInTheDocument()
  })

  it('labels generated French content as pending review', () => {
    renderAt('/vocabulario')
    expect(screen.getAllByText(/Pendiente de revisión/).length).toBeGreaterThan(0)
  })

  it('redirects unknown routes to home', () => {
    renderAt('/no-existe')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tu cuaderno de hoy')
  })
})
