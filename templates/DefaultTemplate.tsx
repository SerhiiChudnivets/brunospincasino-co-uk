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
  .h5ttqqpzfvu5 {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #1a1a2e;
    color: #f5f5f5;
    min-height: 100vh;
  }

  .dz6cue8r1lna {
    background: rgba(26, 26, 46, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #2a2a4a;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .fi83nz8i630r {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .ifp9vewdu3hx {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffd700;
    text-decoration: none;
  }

  .dbpfae9qyn8d {
    display: flex;
    gap: 1.5rem;
  }

  .dbpfae9qyn8d a {
    color: #a0a0a0;
    text-decoration: none;
    transition: color 0.3s;
  }

  .dbpfae9qyn8d a:hover {
    color: #ffd700;
  }

  .urg3ngbbii3e {
    padding: 4rem 1rem;
    text-align: center;
    background: linear-gradient(180deg, #2a2a4a 0%, #1a1a2e 100%);
    position: relative;
  }

  .t3v26x2vgwmz {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.2;
  }

  .guee9epvtosd {
    position: relative;
    max-width: 800px;
    margin: 0 auto;
  }

  .urg3ngbbii3e h1 {
    font-size: 3rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .urg3ngbbii3e p {
    font-size: 1.25rem;
    color: #a0a0a0;
    margin-bottom: 2rem;
  }

  .fi8s2081eaxw {
    display: inline-block;
    background: #ffd700;
    color: #1a1a2e;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, opacity 0.3s;
  }

  .fi8s2081eaxw:hover {
    transform: translateY(-2px);
    opacity: 0.9;
  }

  .hegdw5p6j0jg {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .hegdw5p6j0jg h1, .hegdw5p6j0jg h2, .hegdw5p6j0jg h3 {
    color: #ffd700;
    margin: 2rem 0 1rem;
  }

  .hegdw5p6j0jg p {
    color: #c0c0c0;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }

  .hegdw5p6j0jg a {
    color: #ffd700;
  }

  .fb3ybqb5wbuh {
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .uambsujmgpxx {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  .uambsujmgpxx.doxf064jodyv {
    direction: rtl;
  }

  .uambsujmgpxx.doxf064jodyv > * {
    direction: ltr;
  }

  .fb3ybqb5wbuh h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .fb3ybqb5wbuh p {
    color: #a0a0a0;
    line-height: 1.8;
  }

  .fb3ybqb5wbuh img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }

  .svavgomvtzc7 {
    background: #0f0f1a;
    border-top: 1px solid #2a2a4a;
    padding: 2rem 1rem;
    text-align: center;
    color: #606060;
  }

  .q39soa6374v0 {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .q39soa6374v0 h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 2rem;
    text-align: center;
  }

  .l58kgzw4rn50 {
    background: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 8px;
    margin-bottom: 1rem;
    padding: 1.25rem 1.5rem;
  }

  .b1ikp8evawho {
    font-size: 1.125rem;
    font-weight: 600;
    color: #ffd700;
    margin-bottom: 0.75rem;
  }

  .y92pmi2p8f1e {
    color: #a0a0a0;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .urg3ngbbii3e h1 { font-size: 2rem; }
    .uambsujmgpxx { grid-template-columns: 1fr; }
    .dbpfae9qyn8d { display: none; }
  }
`

export default function DefaultTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="h5ttqqpzfvu5">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="dz6cue8r1lna">
        <div className="fi83nz8i630r">
          <a href="/" className="ifp9vewdu3hx">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '40px'}} /> : siteName}
          </a>
          <nav className="dbpfae9qyn8d">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="urg3ngbbii3e">
        {page.hero_image?.url && (
          <div className="t3v26x2vgwmz" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="guee9epvtosd">
          {page.hero_badge && <span style={{background: 'rgba(255,215,0,0.2)', color: '#ffd700', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.875rem'}}>{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          {page.cta_text && page.cta_link && (
            <a href={page.cta_link} className="fi8s2081eaxw">{page.cta_text}</a>
          )}
        </div>
      </section>

      {page.content && (
        <div className="hegdw5p6j0jg" dangerouslySetInnerHTML={{ __html: page.content }} />
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="fb3ybqb5wbuh">
          <div className={`uambsujmgpxx ${section.layout === 'text-right' ? 'doxf064jodyv' : ''}`}>
            <div>
              {section.heading && <h2>{section.heading}</h2>}
              {section.text && <div dangerouslySetInnerHTML={{ __html: section.text }} />}
              {section.cta_text && section.cta_link && (
                <a href={section.cta_link} className="fi8s2081eaxw" style={{marginTop: '1rem'}}>{section.cta_text}</a>
              )}
            </div>
            {section.image?.url && (
              <div>
                <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />
              </div>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <div className="q39soa6374v0">
          {page.faq_title && <h2>{page.faq_title}</h2>}
          {page.FAQ.map((item, index) => (
            <div key={item.id || index} className="l58kgzw4rn50">
              <div className="b1ikp8evawho">{item.question}</div>
              <div className="y92pmi2p8f1e">{item.answer}</div>
            </div>
          ))}
        </div>
      )}

      <footer className="svavgomvtzc7">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
      </footer>
    </div>
  )
}
