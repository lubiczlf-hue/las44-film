import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from '../App'

it('renders a fully English page with a direct link back to Polish', () => {
  render(<App locale="en" />)

  expect(screen.getByRole('link', { name: 'Switch to Polish' })).toHaveAttribute('href', '/')
  expect(screen.getByRole('heading', { name: 'The true story' })).toBeInTheDocument()
  const history = document.querySelector('#prawdziwa-historia .true-story__body') as HTMLElement
  expect(history).toHaveTextContent('About 60 Home Army soldiers died at Pecynka')
  expect(history).toHaveTextContent('448 civilians in nearby Lipniak-Majorat')
  expect(screen.getByRole('heading', { name: 'Frequently asked questions' })).toBeInTheDocument()
  expect(document.querySelector('.hero__headline')).toHaveTextContent(
    'The Battle of Pecynka — the first war film of its kind in Poland, told in one continuous shot.',
  )
  expect(screen.getByText('Stage 1 of fundraising — development · Overall goal: PLN 400,000')).toBeInTheDocument()
  const answer = screen.getByText('Why are you making this film?').closest('details') as HTMLElement
  expect(answer.querySelectorAll('p')).toHaveLength(3)
  expect(answer).toHaveTextContent('The Battle of Pecynka was one of the bloodiest partisan battles in the region')
  const funding = screen.getByText('What will the money pay for?').closest('details') as HTMLElement
  expect(funding).toHaveTextContent('Our goal is PLN 400,000. We are raising it in stages!')
  expect(funding.querySelectorAll('.faq__funding-stage')).toHaveLength(5)
  const budget = document.querySelector('.budget') as HTMLElement
  expect(budget.textContent).not.toMatch(/\bPLN\s*\d/i)
  expect(budget).toHaveTextContent('five stages')
  expect(budget.textContent).not.toMatch(/PLN 20,000|PLN 50,000|PLN 150,000|PLN 250,000/)
  for (const link of screen.getAllByRole('link', { name: 'Support the film' })) {
    expect(link).toHaveAttribute('href', 'https://pomagam.pl/9crd9m')
  }
  expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument()
  const partners = document.getElementById('patroni') as HTMLElement
  expect(partners).toHaveTextContent('Rafael Film has expressed preliminary interest in distributing “LAS 44” in Polish cinemas.')
  expect(partners).toHaveTextContent('Lead project partner')
  expect(partners).toHaveTextContent('Project partners')
  expect(partners.querySelectorAll('a[target="_blank"]')).toHaveLength(8)
  expect(screen.getByRole('link', { name: 'Stowarzyszenie Obrazy Historii' })).toHaveAttribute('href', 'https://obrazyhistorii.org.pl/')
  expect(screen.getByRole('link', { name: 'Honorary Patronage of the Mayor of Ostrów Mazowiecka' })).toHaveAttribute('href', 'https://www.ostrowmaz.pl/')
  expect(screen.getByRole('link', { name: 'Muzeum Armii Krajowej — Home Army Museum in Kraków' })).toHaveAttribute('href', 'https://muzeum-ak.pl/')
  expect(screen.getByRole('link', { name: 'Grupa Rekonstrukcji Historycznej Zryw — Zryw Historical Reenactment Group' })).toHaveAttribute(
    'href',
    'https://www.facebook.com/profile.php?id=100068181291275',
  )
  const cinemaAnswer = screen.getByText('Where will I be able to watch it?').closest('details') as HTMLElement
  expect(cinemaAnswer).toHaveTextContent('We want “LAS 44” to reach cinemas, and we have taken the first step in that direction.')
  expect(cinemaAnswer.querySelector('strong')).toHaveTextContent('Rafael Film has expressed preliminary interest in distributing the film in Polish cinemas.')
  expect(screen.queryByText('Prawdziwa historia')).not.toBeInTheDocument()
})

it('links from the Polish page to the English version', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Switch to English' })).toHaveAttribute('href', '/en/')
})

it('shares the direct English URL from the English page', async () => {
  render(<App locale="en" />)
  await userEvent.setup().click(screen.getByRole('button', { name: 'Share' }))
  expect(screen.getByRole('dialog', { name: 'Share the LAS 44 website' }).querySelector('input')).toHaveValue('https://las44.pl/en/')
})
