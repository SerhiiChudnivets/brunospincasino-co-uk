import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const getMediaAlt = (media?: MediaFile | null, fallback = '') => {
  if (!media) return fallback
  return media.alt || media.alternativeText || media.name || fallback
}

const styles = `
  .ipvpbk0y0ed0 {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
  }

  .m94k96740c47 {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    background: rgba(10, 10, 10, 0.9);
    backdrop-filter: blur(20px);
  }

  .gxckep5l5xoy {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
  }

  .kvncubb7sqmf {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .kvncubb7sqmf a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s;
  }

  .kvncubb7sqmf a:hover {
    color: #fff;
  }

  .muiqroqd1son {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .tarzna0cvzb8 {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .xyg7e1lh35r2 {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.3) 100%);
  }

  .bz478dnwc2sx {
    position: relative;
    padding: 0 3rem;
    max-width: 50%;
  }

  .kwrvz8xco96i {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: #fff;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1.5rem;
  }

  .muiqroqd1son h1 {
    font-size: 4.5rem;
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .muiqroqd1son p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    max-width: 500px;
  }

  .er65ipt0687d {
    display: inline-block;
    background: #fff;
    color: #0a0a0a;
    padding: 1rem 2.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .er65ipt0687d:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(255,255,255,0.2);
  }

  .fvq9fkws2m09 {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    margin-left: 1rem;
  }

  .fvq9fkws2m09:hover {
    background: rgba(255,255,255,0.1);
    box-shadow: none;
  }

  .txl83z3enelk {
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  .txl83z3enelk:nth-child(even) {
    flex-direction: row-reverse;
  }

  .tzmxkq2fe8jc {
    width: 50%;
    background-size: cover;
    background-position: center;
  }

  .dixzord3p9pr {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 5rem;
    background: #0a0a0a;
  }

  .txl83z3enelk:nth-child(even) .dixzord3p9pr {
    background: #111;
  }

  .txl83z3enelk h2 {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .sa0eh0kuepef {
    font-size: 1.125rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.8;
  }

  .txl83z3enelk .er65ipt0687d {
    margin-top: 2.5rem;
    align-self: flex-start;
  }

  .wgnrb1usewwr {
    padding: 6rem 3rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .wgnrb1usewwr h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .uovik3gxlyzt {
    font-size: 1.125rem;
    line-height: 1.9;
    color: rgba(255,255,255,0.8);
  }

  .uovik3gxlyzt h2, .uovik3gxlyzt h3 {
    color: #fff;
    margin: 2.5rem 0 1rem;
  }

  .uovik3gxlyzt p {
    margin-bottom: 1.5rem;
  }

  .uovik3gxlyzt a {
    color: #ff8e53;
  }

  .a894s9v021jt {
    background: #050505;
    padding: 4rem 3rem;
    text-align: center;
  }

  .bbcq6trh7gau {
    color: rgba(255,255,255,0.4);
    font-size: 0.875rem;
  }

  .cqxwg36g2l29 {
    padding: 6rem 3rem;
    background: #111;
  }

  .fysvhmci1quu {
    max-width: 900px;
    margin: 0 auto;
  }

  .cqxwg36g2l29 h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
  }

  .v4xbhx88a4tu {
    background: #1a1a1a;
    border: 1px solid #222;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .trhzwhhaahy2 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #fff;
    margin-bottom: 0.75rem;
  }

  .kp2zo7o8gb0k {
    color: rgba(255,255,255,0.6);
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .muiqroqd1son h1 { font-size: 3rem; }
    .bz478dnwc2sx { max-width: 70%; }
    .txl83z3enelk { flex-direction: column !important; min-height: auto; }
    .tzmxkq2fe8jc { width: 100%; height: 50vh; }
    .dixzord3p9pr { width: 100%; padding: 3rem 2rem; }
    .txl83z3enelk h2 { font-size: 2rem; }
  }

  @media (max-width: 768px) {
    .muiqroqd1son h1 { font-size: 2.25rem; }
    .bz478dnwc2sx { max-width: 100%; padding: 0 1.5rem; }
    .kvncubb7sqmf { display: none; }
    .m94k96740c47 { padding: 1rem 1.5rem; }
    .fvq9fkws2m09 { margin-left: 0; margin-top: 1rem; display: block; }
  }
`

export default function FullWidthTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="ipvpbk0y0ed0">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="m94k96740c47">
        <a href="/" className="gxckep5l5xoy">
          {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '36px'}} /> : siteName}
        </a>
        <nav className="kvncubb7sqmf">
          <a href="/">Home</a>
          {site.pages?.map((p, i) => (
            <a key={i} href={`/${p.slug}`}>{p.title}</a>
          ))}
          {site.redirect_link && (
            <a href={site.redirect_link} className="er65ipt0687d" style={{padding: '0.6rem 1.5rem', fontSize: '0.85rem'}}>
              {site.register_text || 'Sign Up'}
            </a>
          )}
        </nav>
      </header>

      <section className="muiqroqd1son">
        {page.hero_image?.url && (
          <div className="tarzna0cvzb8" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="xyg7e1lh35r2" />
        <div className="bz478dnwc2sx">
          {page.hero_badge && <span className="kwrvz8xco96i">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          <div>
            {page.cta_text && page.cta_link && (
              <a href={page.cta_link} className="er65ipt0687d">{page.cta_text}</a>
            )}
            {site.login_text && site.redirect_link && (
              <a href={site.redirect_link} className="er65ipt0687d fvq9fkws2m09">{site.login_text}</a>
            )}
          </div>
        </div>
      </section>

      {page.content && (
        <div className="wgnrb1usewwr">
          <div className="uovik3gxlyzt" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="txl83z3enelk">
          {section.image?.url ? (
            <div className="tzmxkq2fe8jc" style={{ backgroundImage: `url(${section.image.url})` }} />
          ) : (
            <div className="tzmxkq2fe8jc" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }} />
          )}
          <div className="dixzord3p9pr">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="sa0eh0kuepef" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="er65ipt0687d">{section.cta_text}</a>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <section className="cqxwg36g2l29">
          <div className="fysvhmci1quu">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="v4xbhx88a4tu">
                <div className="trhzwhhaahy2">{item.question}</div>
                <div className="kp2zo7o8gb0k">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="a894s9v021jt">
        <p className="bbcq6trh7gau">
          {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
        </p>
      </footer>
    </div>
  )
}
