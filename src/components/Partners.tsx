import type { SiteConfig } from '../content/siteConfig'
import { useCopy } from '../content/locale'

export function Partners({ content }: { content: SiteConfig['partners'] }) {
  const t = useCopy()
  return (
    <section className="partners" id="patroni" aria-labelledby="partners-title">
      <div className="partners__inner">
        <p className="section-kicker">{t.supportingInstitutions}</p>
        <h2 id="partners-title">{content.heading}</h2>
        <p className="partners__group-label">{t.honoraryPatronage}</p>
        {content.logos.filter((logo) => logo.featured).map((logo) => (
          <div className="partners__logo partners__logo--featured" key={logo.src}>
            <a className="partners__mark" href={logo.href} target="_blank" rel="noopener noreferrer">
              <img src={logo.src} alt={logo.alt} loading="lazy" />
            </a>
          </div>
        ))}
        <div className="partners__logos">
          {content.logos.filter((logo) => !logo.featured && logo.showInHero !== false).map((logo, index) => (
            <div className={`partners__logo partners__logo--${index + 1}`} key={logo.src}>
              <a className="partners__mark" href={logo.href} target="_blank" rel="noopener noreferrer">
                <img className={logo.invertOnDark ? 'patron-logo--inverted' : undefined} src={logo.src} alt={logo.alt} loading="lazy" />
              </a>
            </div>
          ))}
        </div>
        <div className="partners__distribution">
          <p className="partners__group-label">{content.distribution.heading}</p>
          <a className="partners__distribution-link" href={content.distribution.href} target="_blank" rel="noopener noreferrer">
            <img src={content.distribution.logo} alt="Rafael Film" loading="lazy" />
          </a>
          <p>{content.distribution.description}</p>
        </div>
        <div className="partners__lead">
          <p className="partners__group-label">{t.mainProjectPartner}</p>
          <a className="partners__lead-link" href={content.leadPartner.href} target="_blank" rel="noopener noreferrer">
            <img className="patron-logo--inverted" src={content.leadPartner.logo} alt={content.leadPartner.alt} loading="lazy" />
          </a>
        </div>
        {content.logos.some((logo) => logo.showInHero === false) && (
          <div className="partners__supporting">
            <p className="partners__group-label">{t.projectPartners}</p>
            <div className="partners__logos partners__logos--supporting">
              {content.logos.filter((logo) => logo.showInHero === false).map((logo) => (
                <div className="partners__logo" key={logo.src}>
                  <a className="partners__mark" href={logo.href} target="_blank" rel="noopener noreferrer">
                    <img className={logo.invertOnDark ? 'patron-logo--inverted' : undefined} src={logo.src} alt={logo.alt} loading="lazy" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
