import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { build } from 'vite'

const ssrDirectory = await mkdtemp(join(process.cwd(), '.las44-ssr-'))

try {
  await build({
    logLevel: 'error',
    build: { ssr: 'src/App.tsx', outDir: ssrDirectory, emptyOutDir: true, copyPublicDir: false },
  })
  const { default: App } = await import(pathToFileURL(join(ssrDirectory, 'App.js')).href)
  const output = new URL('../dist/index.html', import.meta.url)
  const englishOutput = new URL('../dist/en/index.html', import.meta.url)
  const polishPolicyOutput = new URL('../dist/polityka-cookies/index.html', import.meta.url)
  const englishPolicyOutput = new URL('../dist/en/cookie-policy/index.html', import.meta.url)
  const html = await readFile(output, 'utf8')
  const emptyRoot = '<div id="root"></div>'

  if (!html.includes(emptyRoot)) {
    throw new Error('Cannot find the empty app root in dist/index.html')
  }

  const polishMarkup = renderToString(createElement(App))
  const englishMarkup = renderToString(createElement(App, { locale: 'en' }))

  await writeFile(output, html.replace(emptyRoot, `<div id="root">${polishMarkup}</div>`))

  const substitutions = [
    ['<html lang="pl">', '<html lang="en">'],
    ['<link rel="canonical" href="https://las44.pl/" />', '<link rel="canonical" href="https://las44.pl/en/" />'],
    ['<meta property="og:locale" content="pl_PL" />', '<meta property="og:locale" content="en_GB" />'],
    ['<meta property="og:locale:alternate" content="en_GB" />', '<meta property="og:locale:alternate" content="pl_PL" />'],
    ['<meta name="description" content="LAS 44 — autorski film fabularny inspirowany wspomnieniami Jerzego Godwoda ps. „Słoma” i bitwą pod Pecynką. Poznaj historię i twórców filmu." />', '<meta name="description" content="LAS 44 is an original feature film inspired by Jerzy Godwod’s memories and the 1944 Battle of Pecynka. Discover the story and meet the filmmakers." />'],
    ['<meta property="og:title" content="LAS 44 — film o bitwie pod Pecynką" />', '<meta property="og:title" content="LAS 44 — a film about the Battle of Pecynka" />'],
    ['<meta property="og:description" content="Autorski film fabularny inspirowany wspomnieniami Jerzego Godwoda, żołnierza AK i uczestnika bitwy pod Pecynką." />', '<meta property="og:description" content="An original feature film inspired by the memories of Jerzy Godwod, a Home Army soldier who fought at Pecynka." />'],
    ['<meta property="og:url" content="https://las44.pl/" />', '<meta property="og:url" content="https://las44.pl/en/" />'],
    ['<meta property="og:image:alt" content="LAS 44 — okładka filmu z logotypami patronów honorowych" />', '<meta property="og:image:alt" content="LAS 44 film cover with honorary patrons’ logos" />'],
    ['<meta name="twitter:title" content="LAS 44 — film o bitwie pod Pecynką" />', '<meta name="twitter:title" content="LAS 44 — a film about the Battle of Pecynka" />'],
    ['<meta name="twitter:description" content="Autorski film fabularny inspirowany wspomnieniami uczestnika bitwy pod Pecynką." />', '<meta name="twitter:description" content="An original feature film inspired by a veteran’s memories of the Battle of Pecynka." />'],
    ['<title>LAS 44 — film o bitwie pod Pecynką</title>', '<title>LAS 44 — a film about the Battle of Pecynka</title>'],
  ]

  let englishHtml = html
  for (const [original, translated] of substitutions) {
    if (!englishHtml.includes(original)) throw new Error(`Missing English metadata source: ${original}`)
    englishHtml = englishHtml.replace(original, translated)
  }

  const originalSchema = '<script type="application/ld+json">'
  const englishSchema = {
    '@context': 'https://schema.org', '@type': 'Movie', name: 'LAS 44',
    alternateName: 'Las44', url: 'https://las44.pl/en/',
    image: 'https://las44.pl/media/las44-social-cover.jpg',
    description: 'An original feature film inspired by Jerzy Godwod’s memories and the 1944 Battle of Pecynka in Puszcza Biała.',
    inLanguage: 'en',
    productionCompany: [
      { '@type': 'Organization', name: 'Space Films Sp. z o.o.' },
      { '@type': 'Organization', name: 'Stowarzyszenie Obrazy Historii' },
    ],
    sameAs: ['https://www.facebook.com/profile.php?id=61588352177926', 'https://www.youtube.com/@FilmLas44'],
  }
  englishHtml = englishHtml.replace(/<script type="application\/ld\+json">.*?<\/script>/, `${originalSchema}${JSON.stringify(englishSchema)}</script>`)
  const englishTemplate = englishHtml
  englishHtml = englishHtml.replace(emptyRoot, `<div id="root">${englishMarkup}</div>`)
  await mkdir(dirname(englishOutput.pathname), { recursive: true })
  await writeFile(englishOutput, englishHtml)

  const policyPages = [
    {
      output: polishPolicyOutput,
      template: html,
      markup: renderToString(createElement(App, { page: 'cookies' })),
      canonical: 'https://las44.pl/polityka-cookies/',
      title: 'Polityka cookies — LAS 44',
      polishAlternate: 'https://las44.pl/polityka-cookies/',
      englishAlternate: 'https://las44.pl/en/cookie-policy/',
    },
    {
      output: englishPolicyOutput,
      template: englishTemplate,
      markup: renderToString(createElement(App, { locale: 'en', page: 'cookies' })),
      canonical: 'https://las44.pl/en/cookie-policy/',
      title: 'Cookie policy — LAS 44',
      polishAlternate: 'https://las44.pl/polityka-cookies/',
      englishAlternate: 'https://las44.pl/en/cookie-policy/',
    },
  ]

  for (const page of policyPages) {
    const policyHtml = page.template
      .replace(emptyRoot, `<div id="root">${page.markup}</div>`)
      .replace(/<link rel="canonical" href="[^"]+" \/>/, `<link rel="canonical" href="${page.canonical}" />`)
      .replace(/<meta property="og:url" content="[^"]+" \/>/, `<meta property="og:url" content="${page.canonical}" />`)
      .replace(/<meta name="robots" content="[^"]+" \/>/, '<meta name="robots" content="noindex, follow" />')
      .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
      .replace(/<meta property="og:title" content="[^"]+" \/>/, `<meta property="og:title" content="${page.title}" />`)
      .replace(/<meta name="twitter:title" content="[^"]+" \/>/, `<meta name="twitter:title" content="${page.title}" />`)
      .replace(/<link rel="alternate" hreflang="pl" href="[^"]+" \/>/, `<link rel="alternate" hreflang="pl" href="${page.polishAlternate}" />`)
      .replace(/<link rel="alternate" hreflang="en" href="[^"]+" \/>/, `<link rel="alternate" hreflang="en" href="${page.englishAlternate}" />`)
      .replace(/<link rel="alternate" hreflang="x-default" href="[^"]+" \/>/, `<link rel="alternate" hreflang="x-default" href="${page.polishAlternate}" />`)
    await mkdir(dirname(page.output.pathname), { recursive: true })
    await writeFile(page.output, policyHtml)
  }
} finally {
  await rm(ssrDirectory, { recursive: true, force: true })
}
