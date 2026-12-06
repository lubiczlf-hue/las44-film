import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('primary visitor flow', () => {
  it('shows the one-shot film description below the logo', () => {
    render(<App />)

    expect(document.querySelector('.hero__headline')).toHaveTextContent(
      'Bitwa pod Pecynką — pierwszy taki film wojenny w Polsce, opowiedziany w jednym nieprzerwanym ujęciu.',
    )
  })

  it('uses the official film logo in the header, hero and footer', () => {
    render(<App />)

    const logos = screen.getAllByRole('img', { name: 'LAS 44 — oficjalny logotyp filmu' })
    expect(logos).toHaveLength(3)
    logos.forEach((logo) => {
      expect(logo).toHaveAttribute('src', '/media/las44-official-logo.png')
    })
    expect(screen.getByRole('heading', { level: 1, name: 'LAS 44 — oficjalny logotyp filmu' })).toBeInTheDocument()
  })

  it('shows the live Pomagam widget and sends every support button to the fundraiser', async () => {
    render(<App />)

    expect(screen.getByTitle('Postęp zbiórki LAS 44 na Pomagam.pl')).toHaveAttribute(
      'src',
      'https://pomagam.pl/las44/widget/stream-progress',
    )
    expect(screen.queryByText(/^Cel: /)).not.toBeInTheDocument()
    expect(document.querySelector('.hero__patrons-label')).toHaveTextContent('Patronat honorowy')
    for (const link of screen.getAllByRole('link', { name: 'Wesprzyj film' })) {
      expect(link).toHaveAttribute('href', 'https://pomagam.pl/9crd9m')
    }
    expect(screen.getByRole('link', { name: /Pomóż nam ocalić tę historię od zapomnienia/ })).toHaveAttribute(
      'href',
      'https://pomagam.pl/9crd9m',
    )

    await userEvent.setup().click(screen.getByRole('button', { name: 'Otwórz menu' }))
    expect(screen.getByRole('dialog', { name: 'Menu' }).querySelector('a.button--gold')).toHaveAttribute(
      'href',
      'https://pomagam.pl/9crd9m',
    )
  })

  it('links the creators button to the introduction before the second film', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'Zobacz zapowiedź filmu' })).toHaveAttribute('href', '#teaser')
    const link = screen.getByRole('link', { name: 'Twórcy o filmie' })
    const target = document.getElementById('o-filmie') as HTMLElement

    expect(link).toHaveAttribute('href', '#o-filmie')
    expect(target).toHaveTextContent('Pierwszy krok już zrobiliśmy')
    expect(target).toHaveTextContent('Twórcy o filmie')
  })

  it('shows the mobile support button only after scrolling', () => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    render(<App />)

  const button = document.querySelector('.mobile-support-cta') as HTMLElement

    expect(button).toHaveAttribute('aria-hidden', 'true')
    expect(button).not.toHaveClass('mobile-support-cta--visible')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 80 })
    fireEvent.scroll(window)
    expect(button).toHaveAttribute('aria-hidden', 'false')
    expect(button).toHaveClass('mobile-support-cta--visible')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    fireEvent.scroll(window)
    expect(button).toHaveAttribute('aria-hidden', 'true')
  })

  it('opens and closes the mobile navigation accessibly', async () => {
    const user = userEvent.setup()
    render(<App />)

    const openButton = screen.getByRole('button', { name: 'Otwórz menu' })
    await user.click(openButton)

    expect(openButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('dialog', { name: 'Menu' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Zamknij menu' }))
    expect(screen.queryByRole('dialog', { name: 'Menu' })).not.toBeInTheDocument()
  })

  it('locks background scrolling and closes the menu with Escape', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Otwórz menu' }))
    expect(document.body.style.overflow).toBe('hidden')

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Menu' })).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('keeps a solid header background from the first screen through scrolling', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toHaveClass('site-header--solid')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 120 })

    fireEvent.scroll(window)

    expect(screen.getByRole('banner')).toHaveClass('site-header--solid')
  })

  it('shows Space Films producer details and the current contact address', () => {
    render(<App />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveTextContent('Producent filmu')
    expect(footer).toHaveTextContent('Partner główny projektu')
    expect(footer).toHaveTextContent('Space Films Sp. z o.o.')
    expect(footer).toHaveTextContent('Stowarzyszenie Obrazy Historii')
    expect(footer).toHaveTextContent('NIP 5213913394')
    expect(footer).toHaveTextContent('KRS 0000869613')
    expect(footer).toHaveTextContent('NIP 5322129699')
    expect(footer).toHaveTextContent('REGON 546200868')
    expect(footer).toHaveTextContent('franek@obrazyhistorii.org.pl')
    expect(footer).not.toHaveTextContent('Regulamin')
    expect(footer).not.toHaveTextContent('Polityka prywatności')
    expect(screen.getByRole('link', { name: 'LAS 44 na Facebooku' })).toHaveAttribute('href', 'https://www.facebook.com/profile.php?id=61588352177926')
    expect(screen.getByRole('link', { name: 'Facebook LAS 44' })).toHaveAttribute('href', 'https://www.facebook.com/profile.php?id=61588352177926')
    expect(screen.getByRole('link', { name: 'LAS 44 na YouTube' })).toHaveAttribute('href', 'https://www.youtube.com/@FilmLas44')
  })

  it('shows all seven FAQ answers and a usable email link for sponsors', () => {
    render(<App />)
    const faq = document.getElementById('faq') as HTMLElement
    expect(faq.querySelectorAll('details')).toHaveLength(7)
    expect(faq).toHaveTextContent('Chcemy ocalić pamięć o młodych ludziach')
    const funding = screen.getByText('Na co zostaną przeznaczone pieniądze?').closest('details') as HTMLElement
    expect(funding).toHaveTextContent('Nasz cel – 400 000 zł. Zbieramy etapami!')
    expect(funding.querySelectorAll('.faq__funding-stage')).toHaveLength(5)
    expect(funding).toHaveTextContent('ETAP I – 20 000 zł')
    expect(funding).toHaveTextContent('ETAP V – 400 000 zł')
    expect(funding).toHaveTextContent('Podane kwoty oznaczają łączne progi zbiórki')
    expect(funding).toHaveTextContent('Postprodukcja będzie finansowana oddzielnie')
    const budget = document.querySelector('.budget') as HTMLElement
    expect(budget.textContent).not.toMatch(/\d[\d\s\u00a0]*zł/i)
    expect(budget).toHaveTextContent('Zbiórkę prowadzimy w pięciu etapach')
    expect(budget).toHaveTextContent('postprodukcja będzie finansowana oddzielnie')
    expect(budget.textContent).not.toMatch(/20 000|50 000|150 000|250 000/)
    expect(faq).toHaveTextContent('Termin premiery zależy od zebrania środków')
    expect(faq).toHaveTextContent('żeby „LAS 44” trafił do kin')
    expect(faq).toHaveTextContent('podniesiemy cel zbiórki')
    expect(faq.querySelector('details:nth-child(5) a')).toHaveAttribute('href', 'mailto:franek@obrazyhistorii.org.pl')
  })

  it('offers a share link and a direct Facebook share option', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Udostępnij' }))
    const dialog = screen.getByRole('dialog', { name: 'Udostępnij stronę LAS 44' })
    expect(dialog.querySelector('input')).toHaveValue('https://las44.pl/')
    expect(screen.getByRole('link', { name: 'Udostępnij na Facebooku' })).toHaveAttribute('href', 'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Flas44.pl%2F')
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Udostępnij stronę LAS 44' })).not.toBeInTheDocument()
  })
})
