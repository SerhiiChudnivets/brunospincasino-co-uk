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
  .oc87f2isu3z2 {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .b5kg9ezxe7zy {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nn9no0ibjn2x {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .otf6oz3dx66p {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .r3gstwa7efn8 {
    display: flex;
    gap: 1.5rem;
  }

  .r3gstwa7efn8 a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .r3gstwa7efn8 a:hover {
    color: #1a1a1a;
  }

  .i87vchy7gtu4 {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .a4ynhl5m19l1 {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .cwyoneuz6x8n {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .i87vchy7gtu4 h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .xv4of7a6mjmc {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .mogmg7mdrbtb {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .jnd1n4ytofhk {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .jnd1n4ytofhk h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .jnd1n4ytofhk h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .jnd1n4ytofhk p {
    margin-bottom: 1.75rem;
  }

  .jnd1n4ytofhk a {
    color: #0066cc;
    text-decoration: underline;
  }

  .jnd1n4ytofhk blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .jnd1n4ytofhk ul, .jnd1n4ytofhk ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .jnd1n4ytofhk li {
    margin-bottom: 0.75rem;
  }

  .jnd1n4ytofhk img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .lm4o7a1nmr8y {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .lm4o7a1nmr8y h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .y903p2kk6qyx {
    color: #555;
    line-height: 1.8;
  }

  .lm4o7a1nmr8y img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .w2g2yypyohjl {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .w2g2yypyohjl:hover {
    background: #333;
  }

  .z9oa5o27hdcc {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .pakq83azlekp {
    margin: 3rem 0;
  }

  .pakq83azlekp h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .mg05f3s1av0b {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .a5c2inr5ybx2 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .rxplbvfetysw {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .i87vchy7gtu4 h1 { font-size: 1.75rem; }
    .jnd1n4ytofhk { font-size: 1rem; }
    .r3gstwa7efn8 { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="oc87f2isu3z2">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="b5kg9ezxe7zy">
        <div className="nn9no0ibjn2x">
          <a href="/" className="otf6oz3dx66p">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="r3gstwa7efn8">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="i87vchy7gtu4">
        <header className="a4ynhl5m19l1">
          {page.hero_badge && <span className="cwyoneuz6x8n">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="xv4of7a6mjmc">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={getMediaAlt(page.hero_image, page.title)} className="mogmg7mdrbtb" />
        )}

        {page.content && (
          <div className="jnd1n4ytofhk" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="lm4o7a1nmr8y">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="y903p2kk6qyx" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="w2g2yypyohjl">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="w2g2yypyohjl">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="pakq83azlekp">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="mg05f3s1av0b">
                <div className="a5c2inr5ybx2">{item.question}</div>
                <div className="rxplbvfetysw">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="z9oa5o27hdcc">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}
