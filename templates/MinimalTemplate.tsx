import React, { useEffect, useState } from 'react'
import Head from 'next/head'
import { renderSeoMarkup } from './seoMarkup'

/**
 * Внутрішні посилання в контенті (поле content з Постмаксу) → просте <a href="/шлях/">текст</a>.
 * Внутрішнє = відносний шлях ("/games/", "#anchor") або повний URL на домен сайту
 * ("https://site.com/games/" → "/games/"). Прибираються target, rel, class та інші атрибути.
 * Посилання на інші сайти лишаються без змін.
 */
function cleanInternalLinks(html: string, siteUrl?: string): string {
  if (!html || !/<a\b/i.test(html)) return html
  const host = String(siteUrl || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/[/?#].*$/, '')
    .toLowerCase()

  return html.replace(/<a\b([^>]*)>/gi, (tag, attrs: string) => {
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i)
    if (!hrefMatch) return tag
    const href = (hrefMatch[1] ?? hrefMatch[2] ?? hrefMatch[3] ?? '').trim()

    let path: string | null = null
    if (/^\/(?!\/)/.test(href) || href.startsWith('#')) {
      path = href
    } else if (host) {
      const abs = href.match(/^(?:https?:)?\/\/([^/?#]+)(.*)$/i)
      const linkHost = abs ? abs[1].toLowerCase().replace(/^www\./, '').replace(/:\d+$/, '') : ''
      if (abs && linkHost === host) path = abs[2] || '/'
    }
    if (path === null) return tag // посилання на інший сайт — без змін
    if (!path.startsWith('/') && !path.startsWith('#')) path = `/${path}`
    return `<a href="${path.replace(/"/g, '&quot;')}">`
  })
}

/**
 * Ділить HTML-контент (поле content з Постмаксу) на <section> по H2:
 * кожен H2 верхнього рівня + усе до наступного H2 → <section>. Контент до першого H2 лишається як є.
 * H2, вкладені в інші блоки, не чіпаються. <section> без стилів — візуально нічого не змінюється.
 */
const H2_SECTION_VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
])

function wrapH2Sections(html: string): string {
  if (!html || !/<h2[\s>]/i.test(html)) return html

  // Позиції H2, що стоять на верхньому рівні контенту (глибина вкладеності 0)
  const splitPoints: number[] = []
  const tagRegex = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)\b[^>]*?(\/?)>/g
  let depth = 0
  let match: RegExpExecArray | null

  while ((match = tagRegex.exec(html)) !== null) {
    if (match[0].startsWith('<!--')) continue
    const isClosing = match[1] === '/'
    const tag = match[2].toLowerCase()
    const selfClosing = match[3] === '/' || H2_SECTION_VOID_TAGS.has(tag)

    if (isClosing) {
      depth = Math.max(0, depth - 1)
    } else {
      if (tag === 'h2' && depth === 0) splitPoints.push(match.index)
      if (!selfClosing) depth += 1
    }
  }

  if (splitPoints.length === 0) return html

  let result = html.slice(0, splitPoints[0])
  splitPoints.forEach((start, i) => {
    const end = i + 1 < splitPoints.length ? splitPoints[i + 1] : html.length
    result += `<section>${html.slice(start, end)}</section>`
  })
  return result
}


interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
  formats?: any
}

interface MenuItem {
  id?: number
  label: string
  url?: string
  link?: string
  open_in_new_tab?: boolean
  openInNewTab?: boolean
  submenu?: MenuItem[]
}

interface FooterImage {
  id?: number
  link?: string
  alt?: string
  image_alt?: string
  image?: string | MediaFile | MediaFile[] | null
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  hero_badge?: string
  heroBadge?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  cta_text?: string
  ctaText?: string
  cta_link?: string
  login_text?: string
  register_text?: string
  redirect_link?: string
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string
  cta_background?: string
  tagline?: string
  header_menu?: MenuItem[]
  footer_menu?: MenuItem[]
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
  popup_logo?: any
  popup_text?: string
  popupText?: string
  get_bonus_btn_text?: string
  logo?: any
  [key: string]: any
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: any
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: MenuItem[]
  footer_menu?: MenuItem[]
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  hero_badge?: string
  cta_text?: string
  tagline?: string
  content?: string
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string
  cta_background?: string
  main_background_img?: any
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
  popup_logo?: any
  popup_text?: string
  popupText?: string
  get_bonus_btn_text?: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string
  [key: string]: any
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; }

  body {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
  }

  .kfvxi8beip6x { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }

  .thz6x4s70ue8 {
    position: sticky; top: 0; z-index: 50;
    background: var(--secondary); backdrop-filter: blur(12px);
  }

  .xlo78n9z6y0w {
    display: flex; align-items: center; justify-content: space-between; padding: 1rem 0;
  }

  .mkg6559bzosu { display: flex; align-items: center; gap: 0.5rem; }
  .bjhz24z4x5oh { width: 100%; height: 45px; object-fit: contain; }
  .q0brj480kj90 { font-size: 1.5rem; font-weight: 700; color: var(--primary); text-decoration: none; }
  .gvqqvetk8btg { display: flex; gap: 0.75rem; }

  .qqcbpt58uxrq,
  .aotk7il37nhp {
    display: none; align-items: center; justify-content: center;
    width: 2.5rem; height: 2.5rem; border: 1px solid var(--border);
    border-radius: 0.5rem; background: transparent; color: var(--foreground); cursor: pointer;
  }

  .u0ivdp76whpm {
    padding: 0.5rem 1.5rem; font-weight: 600; border-radius: calc(var(--radius) * 1);
    cursor: pointer; transition: all 0.3s; border: none; font-size: 0.95rem;
  }
  .tmdk0xsxz331 { background: transparent; border: 1px solid var(--primary); color: var(--primary); }
  .tmdk0xsxz331:hover { background: var(--primary); color: var(--primary-foreground); }
  .tywtal2zg8p0 { background: var(--button-bg); color: var(--button-text-color); }
  .tywtal2zg8p0:hover { opacity: 0.9; }
  .wxjmvklgw82j { padding: 1rem 2rem; font-size: 1.125rem; }
  .aol8h9arfnnr { background: var(--cta-bg); box-shadow: 0 0 30px hsla(var(--button-bg), 0.4); }
  .zw8l3bllahmg .lyc2w2h1lrgf { background: var(--cta-bg); }
  .lyc2w2h1lrgf { color: var(--color-main-btn); box-shadow: 0 0 10px var(--primary); }

  .j2nu5gtge7ac {
    display: flex; align-items: center; justify-content: center; gap: 2rem;
    overflow-x: auto; color: var(--primary);
  }
  .j2nu5gtge7ac li { list-style-type: none; }
  .cqeuwck1ep1d { position: relative; }
  .rq87nifqbgin {
    color: var(--muted-foreground); text-decoration: none; font-weight: 500;
    white-space: nowrap; transition: color 0.3s; display: flex; align-items: center; gap: 0.25rem;
  }
  .rq87nifqbgin:hover { color: var(--primary); }
  .sgnt94en1ccm { font-size: 10px; transition: transform 0.3s; }
  .cqeuwck1ep1d:hover .sgnt94en1ccm { transform: rotate(180deg); }
  .c84ib9lxcj97 {
    position: absolute; top: 100%; left: 0; background: var(--secondary);
    border: 1px solid var(--border); border-radius: 8px; padding: 0.5rem 0;
    min-width: 200px; z-index: 1000; opacity: 0; visibility: hidden;
    transform: translateY(-10px); transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .cqeuwck1ep1d:hover .c84ib9lxcj97 { opacity: 1; visibility: visible; transform: translateY(0); }
  .c84ib9lxcj97 a {
    display: block; color: var(--muted-foreground); text-decoration: none;
    padding: 0.5rem 1rem; transition: all 0.3s; white-space: nowrap;
  }
  .c84ib9lxcj97 a:hover { background: var(--background); color: var(--primary); }

  .k2slqgzr974g {
    position: relative; width: 100%; height: auto; overflow: hidden;
    padding: 5rem; background-size: cover; background-position: center center;
  }
  .d8q9h7olag94 { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .u0yauvao0rph { position: absolute; inset: 0; }
  .l1pcock23vmb {
    position: absolute; background: linear-gradient(180deg, rgba(25, 25, 25, 0.00) 0%, #191919 100%);
    height: 30px; width: 100%; bottom: -1px; left: 0; z-index: 1;
  }
  .e8slg38yrw7t {
    position: relative; height: 100%; display: flex; flex-direction: column;
    justify-content: center; max-width: 40rem;
  }
  .qih7o2uw2btr {
    display: inline-block; background: rgba(0, 0, 0, 0.8);
    color: var(--primary); padding: 0.25rem 1rem; border-radius: 9999px;
    font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem; width: fit-content;
  }
  .nawcfyrxtezc {
    background: rgba(0, 0, 0, 0.75); padding: 1.5rem; border-radius: 1rem; margin-bottom: 1rem;
  }
  .afucjh3jdxqh {
    font-size: 3.5rem; font-weight: 700; color: var(--primary);
    margin-bottom: 1rem; line-height: 1.1;
  }
  .rjzd1onxj4jb { font-size: 1.25rem; color: var(--primary); margin-bottom: 0.5rem; }
  .bl7q9p6992w1 { color: var(--muted-foreground); margin-bottom: 2rem; }

  .cv1xd4ybbwah { padding: 2rem 0; background: var(--background); }

  .p8pyxb7qv0e0 { padding: 0 0 4rem 0; background: var(--background); }
  .p8pyxb7qv0e0 .ti4f129prh4h { line-height: unset; }
  .mvafee7zvuyd { line-height: 1.25; font-size: 2rem; font-weight: 700; color: var(--primary); text-align: center; }
  .od6psg2acumq { display: flex; flex-direction: column; gap: 1.5rem; }
  .nji189y5czbe {
    background: var(--card); border-radius: 1.75rem; padding: 1rem; cursor: pointer;
    box-shadow: 0 0 5px var(--primary); transition: all 0.3s ease;
  }
  .kqvgs48mpyzl {
    font-size: 1.125rem; font-weight: 700; color: var(--primary);
    display: flex; justify-content: space-between; align-items: center;
    cursor: pointer; transition: background 0.3s ease;
  }
  .kqvgs48mpyzl:hover { background-color: var(--secondary); }
  .ykonjktxelim {
    padding: 0; color: var(--muted-foreground); line-height: 1.6;
    height: 0; overflow: hidden; opacity: 0;
    transition: height 0.3s ease-out, opacity 0.3s ease-out; max-height: 1000px;
  }
  .ykonjktxelim.iura4j2e50mr { height: auto; opacity: 1; }
  .vtokha3nusce { display: flex; margin-left: 1rem; transition: transform 0.3s ease; }
  .vtokha3nusce svg { transition: transform 0.3s ease; }
  .vtokha3nusce.iura4j2e50mr { transform: rotate(180deg); }
  .ti4f129prh4h {
    max-width: none; margin: 0 auto; padding: 0 2rem; color: var(--foreground);
    line-height: 1.5; font-size: 1rem;
  }
  .ti4f129prh4h h1, .ti4f129prh4h h2, .ti4f129prh4h h3, .ti4f129prh4h h4 {
    line-height: 1.25;
    color: var(--primary); margin: 1.5rem 0 0.75rem; font-weight: 700; text-align: center;
  }
  .ti4f129prh4h h1 { font-size: 2.5rem; }
  .ti4f129prh4h h2 { font-size: 2rem; }
  .ti4f129prh4h h3 { font-size: 1.5rem; }
  .ti4f129prh4h p {
    margin-bottom: 1rem; color: var(--muted-foreground);
    line-height: 1.5; font-size: 1rem; font-weight: 200;
  }
  .ti4f129prh4h a { color: var(--button-bg); text-decoration: underline; }
  .ti4f129prh4h a:hover { opacity: 0.8; }
  /* Внутрішня перелінковка — кольором заголовків */
  .ti4f129prh4h a[href^="/"], .ti4f129prh4h a[href^="#"] { color: var(--primary); }
  .ti4f129prh4h img {
    display: block; max-width: 100%; height: auto; object-fit: contain; border-radius: 0.5rem;
  }
  .ti4f129prh4h ul, .ti4f129prh4h ol {
    margin: 1rem 0; padding-left: 1.25rem; color: var(--muted-foreground);
  }
  .ti4f129prh4h li { margin-bottom: 0.25rem; }
  .ti4f129prh4h table {
    width: 100%; border-collapse: separate; border-spacing: 0; margin: 1rem 0;
    background: var(--background); border-radius: 10px; overflow: hidden;
  }
  .ti4f129prh4h thead th {
    background: var(--secondary); color: var(--primary); text-align: left;
    font-weight: 700; font-size: 1rem; line-height: 1.4; padding: 1rem;
  }
  .ti4f129prh4h tbody td {
    color: var(--muted-foreground); font-size: 1.05rem; line-height: 1.45;
    padding: 0.95rem 1rem; vertical-align: top; transition: background-color 0.2s ease;
  }
  .ti4f129prh4h thead tr { border-bottom: 1px solid var(--border); }
  .ti4f129prh4h tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border); }
  .ti4f129prh4h tbody tr:hover td {
    background: var(--secondary); box-shadow: inset 0 0 0 9999px rgba(255, 255, 255, 0.06);
    color: var(--foreground);
  }
  .ti4f129prh4h blockquote {
    border-left: 4px solid var(--primary); padding-left: 1.5rem;
    margin: 1.5rem 0; font-style: italic; color: var(--muted-foreground);
  }

  .gp4fydw0k89e {
    background: var(--secondary); border-top: 1px solid var(--border); padding: 2rem 0 7rem 0;
  }
  .xypxlm7lspic { display: flex; flex-direction: column; gap: 1.5rem; }
  .be74u2qp60aj {
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem;
  }
  .l9v8zs42urm7 { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
  .utm4dzp9bmaz { display: flex; align-items: center; line-height: 0; transition: opacity 0.2s ease; }
  .utm4dzp9bmaz:hover { opacity: 0.8; }
  .yeo1yxfbz7j2 { display: block; max-width: 160px; max-height: 42px; object-fit: contain; }
  .c3y17rwat968 { display: flex; align-items: center; gap: 0.5rem; color: var(--muted-foreground); font-size: 0.875rem; }
  .rv7hvxq73kea {
    display: flex; align-items: center; justify-content: center; width: 2.5rem; height: 2.5rem;
    border-radius: 50%; border: 2px solid hsl(0 84% 60%); color: hsl(0 84% 60%);
    font-weight: 700; font-size: 0.875rem;
  }
  .m1vhkbe8ztby { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
  .e7jqp8zxaw4v {
    color: var(--muted-foreground); text-decoration: none; font-size: 0.875rem; transition: color 0.3s;
  }
  .e7jqp8zxaw4v:hover { color: var(--primary); }
  .o7ewr58vhlt3 { position: relative; list-style-type: none; }
  .v49rih4quftr {
    position: absolute; top: 100%; left: 0; background: var(--secondary);
    border-radius: 8px; padding: 0.5rem 0; min-width: 160px; z-index: 1000;
    opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .o7ewr58vhlt3:hover .v49rih4quftr { opacity: 1; visibility: visible; transform: translateY(0); }
  .v49rih4quftr a {
    display: block; color: var(--muted-foreground); text-decoration: none;
    padding: 0.5rem 1rem; transition: all 0.3s; white-space: nowrap;
  }
  .v49rih4quftr a:hover { background: var(--background); color: var(--primary); }
  .wv9z52amcaey { padding-top: 1.5rem; border-top: 1px solid var(--border); text-align: center; }
  .x9b0aqgod7w6 { color: var(--muted-foreground); font-size: 0.875rem; }

  .zw8l3bllahmg {
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 50;
    background: var(--card); border-top: 1px solid hsla(var(--primary), 0.3);
    box-shadow: 0 -2px 15px var(--primary); animation: slideUp 0.3s ease-out;
  }
  .zw8l3bllahmg.ykgedsw745ux { display: none; }

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  .r2prea6k02o9 {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem; gap: 1rem;
  }

  .v7nzl269f29j {
    font-size: 1.125rem; font-weight: 700; color: var(--primary);
    flex: 1; text-align: center;
  }

  .v914k5ejltdo { display: flex; align-items: center; gap: 0.5rem; }

  .vkp8cx3we9h6 {
    padding: 0.25rem; color: var(--muted-foreground); background: transparent;
    border: none; cursor: pointer; transition: color 0.3s;
  }
  .vkp8cx3we9h6:hover { color: var(--foreground); }

  /* Mobile: side paddings halved */
  @media (max-width: 768px) {
    .kfvxi8beip6x { padding: 0 0.5rem; }
    .uhwi2coom0o6, .fjcvmzk4j5y1, .ti4f129prh4h { padding: 0 1rem; }
    .nawcfyrxtezc { padding: 1.5rem 0.75rem; }
    .ihaz67lol8fs { left: -0.5rem; }
    .dtf3k6euxb52 { right: -0.5rem; }
  }

  @media (max-width: 768px) {
    html, body { overflow-x: hidden; }
    .thz6x4s70ue8 {
      position: fixed; top: 0; left: 0; right: 0;
      backdrop-filter: none; z-index: 6000;
    }
    .thz6x4s70ue8 + * { margin-top: 150px; }
    .xlo78n9z6y0w {
      position: relative; flex-direction: column; justify-content: center;
      gap: 0.75rem; padding: 1rem 3.25rem 1rem;
    }
    .xlo78n9z6y0w .mkg6559bzosu { justify-content: center; }
    .gvqqvetk8btg { justify-content: center; flex-wrap: wrap; order: 2; }
    .qqcbpt58uxrq {
      display: flex; position: absolute; top: 1rem; right: 0; z-index: 1001;
    }
    .u1bbz21uksio {
      position: fixed; top: 0; right: -100%; bottom: 0;
      width: min(82vw, 320px); height: 100vh; min-height: 100dvh; max-height: 100dvh;
      padding: 4.5rem 1.25rem 1.25rem;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      border-left: 1px solid var(--border);
      box-shadow: -18px 0 40px rgba(0, 0, 0, 0.35);
      transition: right 0.25s ease; z-index: 5000; isolation: isolate; overflow-y: auto;
    }
    .u1bbz21uksio::before {
      content: ''; position: absolute; inset: 0;
      background: color-mix(in srgb, var(--secondary) 92%, #000); z-index: -1;
    }
    .u1bbz21uksio.iura4j2e50mr { right: 0; }
    .aotk7il37nhp { display: flex; position: absolute; top: 1rem; right: 1rem; }
    .j2nu5gtge7ac {
      flex-direction: column; align-items: flex-start; justify-content: flex-start;
      gap: 1rem; overflow: visible; position: relative; z-index: 1;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
    }
    .cqeuwck1ep1d { width: 100%; }
    .rq87nifqbgin { width: 100%; font-size: 1.05rem; }
    .c84ib9lxcj97 {
      position: static; min-width: 0; margin-top: 0.5rem; padding: 0 0 0 1rem;
      background: transparent; border: 0; border-radius: 0; box-shadow: none;
      opacity: 1; visibility: visible; transform: none;
    }
    .k2slqgzr974g { padding: 2rem 1rem; }
    .afucjh3jdxqh { font-size: 2.5rem; }
    .r2prea6k02o9 { padding: 1rem 0; }
    .r2prea6k02o9 .bjhz24z4x5oh { height: 30px; }
    .v7nzl269f29j { font-size: 0.775rem; }
    .r2prea6k02o9 .u0ivdp76whpm { font-size: 0.75rem; }
    .ti4f129prh4h { font-size: 1rem; }
    .ti4f129prh4h table { overflow-x: auto; white-space: nowrap; display: block; text-align: left; }
    .ti4f129prh4h img {
      float: none !important; margin: 1.25rem auto !important;
      max-width: 100%; height: auto;
    }
    .gvqqvetk8btg .u0ivdp76whpm { padding: 0.375rem 1rem; font-size: 0.875rem; }
  }
`

export default function MinimalTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const data: SiteData = require('../data.json')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [isPopupDismissed, setIsPopupDismissed] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  const getMediaUrl = (media?: MediaFile | MediaFile[] | string | null) => {
    if (!media) return ''
    if (typeof media === 'string') return media
    if (Array.isArray(media) && media.length > 0) return media[0].url || ''
    if (typeof media === 'object' && 'url' in media) return media.url || ''
    return ''
  }

  const getMediaAlt = (media?: MediaFile | MediaFile[] | string | null, fallback = '') => {
    if (!media) return fallback
    if (typeof media === 'string') return fallback
    if (Array.isArray(media)) return getMediaAlt(media[0], fallback)
    return media.alt || media.alternativeText || media.name || fallback
  }

  const normalizeUrl = (url?: string) => {
    if (!url) return '#'
    if (/^https?:\/\//i.test(url)) return url
    return `https://${url}`
  }

  const getHtmlHeadContent = () => {
    const pageSlug = page.slug?.replace(/^\/|\/$/g, '')
    const sourcePage = Array.isArray(data.pages)
      ? data.pages.find((item) => item.slug?.replace(/^\/|\/$/g, '') === pageSlug)
      : undefined
    const pageHtmlHead = [sourcePage?.htmlHead, sourcePage?.html_head, sourcePage?.htmlhead, page.htmlHead, page.html_head, page.htmlhead]
      .find((value) => typeof value === 'string' && value.trim())
    const dataHtmlHead = [data.html_head, data.htmlHead, data.htmlhead]
      .find((value) => typeof value === 'string' && value.trim())

    return pageHtmlHead || dataHtmlHead || ''
  }

  const extractMetaDescription = (html: string): string => {
    if (!html) return ''
    const descriptionMatch =
      html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
      html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i)
    return descriptionMatch?.[1]?.trim() || ''
  }

  const renderHeadTags = (html: string) => {
    const normalizeAttributeName = (name: string) => {
      if (name === 'charset') return 'charSet'
      if (name === 'http-equiv') return 'httpEquiv'
      if (name === 'crossorigin') return 'crossOrigin'
      return name
    }

    const parseAttributes = (source: string) => {
      const attrs: Record<string, string | boolean> = {}
      const attrRegex = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
      let match: RegExpExecArray | null

      while ((match = attrRegex.exec(source)) !== null) {
        const name = normalizeAttributeName(match[1].toLowerCase())
        attrs[name] = match[2] ?? match[3] ?? match[4] ?? true
      }

      return attrs
    }

    const tags: React.ReactNode[] = []
    const seenHeadTags = new Set<string>()
    const tagRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>|<(meta|link)\b([^>]*)\/?>/gi
    let match: RegExpExecArray | null

    while ((match = tagRegex.exec(html)) !== null) {
      const isScript = match[1] !== undefined
      const tagName = isScript ? 'script' : match[3]?.toLowerCase()
      const attrs = parseAttributes(isScript ? match[1] : match[4])
      const key = tags.length

      if (tagName === 'meta') {
        const metaName = typeof attrs.name === 'string' ? attrs.name.toLowerCase() : ''
        const metaProperty = typeof attrs.property === 'string' ? attrs.property.toLowerCase() : ''
        const metaHttpEquiv = typeof attrs.httpEquiv === 'string' ? attrs.httpEquiv.toLowerCase() : ''
        const metaContent = typeof attrs.content === 'string' ? attrs.content.toLowerCase() : ''
        const metaKey = metaName || metaProperty || metaHttpEquiv || (attrs.charSet ? 'charset' : '')
        const metaDedupKey = metaKey ? `meta:${metaKey}:${metaContent}` : `meta:${key}`
        if (metaName === 'description') continue
        if (seenHeadTags.has(metaDedupKey)) continue
        seenHeadTags.add(metaDedupKey)
        tags.push(<meta key={metaDedupKey} {...attrs} />)
      }

      if (tagName === 'link') {
        const linkRel = typeof attrs.rel === 'string' ? attrs.rel.toLowerCase() : ''
        const linkHreflang = typeof attrs.hrefLang === 'string' ? attrs.hrefLang : typeof attrs.hreflang === 'string' ? attrs.hreflang : ''
        const linkKey = linkRel === 'canonical' ? 'link:canonical' : `link:${linkRel}:${linkHreflang.toLowerCase()}:${attrs.href || key}`
        if (seenHeadTags.has(linkKey)) continue
        seenHeadTags.add(linkKey)
        tags.push(<link key={linkKey} {...attrs} />)
      }

      if (tagName === 'script') {
        tags.push(
          <script
            key={key}
            {...attrs}
            dangerouslySetInnerHTML={{ __html: match[2] || '' }}
          />
        )
      }
    }

    return tags
  }

  const htmlHeadContent = getHtmlHeadContent()
  const mainBackground = page.main_background || site.main_background || '#1a202c'
  const secondaryBackground = page.secondary_background || site.secondary_background || '#2d3748'
  const buttonBackground = page.button_background || site.button_background || '#f59e0b'
  const ctaBackground = page.cta_background || site.cta_background || buttonBackground
  const buttonText = page.button_text || site.button_text || '#1a202c'
  const buttonTextColor = page.button_text_color || site.button_text_color || page.button_text || site.button_text || '#1a202c'
  const textColor = page.text_color || site.text_color || '#f7fafc'
  const colorHighlightText = page.color_highlight_text || site.color_highlight_text || '#f59e0b'
  const colorMainBtnText = page.color_main_btn_text || site.color_main_btn_text || '#fff'
  const siteName = site.site_name || site.name || 'LuckySpin'
  const pageSeoDescription = page.seoDescription || page.seo_description || site.seoDescription || site.seo_description || ''
  const pageSeoTitle = page.seoTitle || page.seo_title || site.seoTitle || site.seo_title || ''
  const metaDescription = pageSeoDescription || extractMetaDescription(htmlHeadContent)
  const heroTitle = page.heroTitle || page.hero_title || site.heroTitle || site.hero_title || page.title || siteName
  const heroSubtitle = page.heroSubtitle || page.hero_subtitle || site.heroSubtitle || site.hero_subtitle || ''
  const pageHeroBadge = Object.prototype.hasOwnProperty.call(page, 'heroBadge') ? page.heroBadge : page.hero_badge
  const heroBadge = typeof pageHeroBadge === 'string' ? pageHeroBadge.trim() : ''
  const pageCtaText = [page.ctaText, page.cta_text].find((value) => typeof value === 'string' && value.trim())
  const ctaText = pageCtaText || site.ctaText || site.cta_text || ''
  const redirectLink = page.cta_link || page.redirect_link || site.redirect_link || '/'
  const loginText = page.login_text || site.login_text
  const registerText = page.register_text || site.register_text
  const headerMenu = Array.isArray(page.header_menu) && page.header_menu.length > 0 ? page.header_menu : site.header_menu || []
  const footerMenu = Array.isArray(page.footer_menu) && page.footer_menu.length > 0 ? page.footer_menu : site.footer_menu || []
  const urlSite = site.url || '/'
  const year = new Date().getFullYear()

  useEffect(() => {
    const handleScroll = () => {
      if (!isPopupDismissed && window.scrollY > window.innerHeight * 0.5) {
        setShowPopup(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isPopupDismissed])

  const faqTitle = page.faqTitle || page.faq_title || site.faqTitle || site.faq_title
  const pageFaqs = Array.isArray(page.faq) ? page.faq : Array.isArray(page.FAQ) ? page.FAQ : []
  const siteFaqs = Array.isArray(site.faq) ? site.faq : Array.isArray(site.FAQ) ? site.FAQ : []
  const faqs: { id?: number; question: string; answer: string }[] = pageFaqs.length > 0 ? pageFaqs : siteFaqs


  const replaceVariables = (content: string): string => {
    if (!content) return content
    return content.replace(/\{\{([^}]+)\}\}/g, (match, variableName) => {
      const trimmedName = variableName.trim()
      const pageValue = page[trimmedName]
      const siteValue = site[trimmedName]

      if (pageValue !== undefined && pageValue !== null) return String(pageValue)
      if (siteValue !== undefined && siteValue !== null) return String(siteValue)
      return match
    })
  }

  const contentSource = page.content || site.content || ''
  const processedContent = contentSource ? replaceVariables(contentSource) : ''
  const backgroundImage = getMediaUrl(page.heroImage || page.hero_image || site.heroImage || site.hero_image || site.main_background_img)
  const popupLogoSource = page.popup_logo || site.popup_logo
  const popupLogo = getMediaUrl(popupLogoSource)
  const pagePopupText = [page.popupText, page.popup_text].find((value) => typeof value === 'string' && value.trim())
  const sitePopupText = [site.popupText, site.popup_text].find((value) => typeof value === 'string' && value.trim())
  const popupText = pagePopupText || sitePopupText || page.tagline || site.tagline || ''
  const popupButtonText = pageCtaText || page.get_bonus_btn_text || site.get_bonus_btn_text || ctaText
  const footerImagesSource = Array.isArray(page.footer_images) && page.footer_images.length > 0
    ? page.footer_images
    : Array.isArray(page.footerImages) && page.footerImages.length > 0
      ? page.footerImages
      : Array.isArray(site.footer_images) && site.footer_images.length > 0
        ? site.footer_images
        : site.footerImages || []
  const footerImages = footerImagesSource
    .map((item, index) => ({
      ...item,
      imageUrl: getMediaUrl(item.image || undefined),
      imageAlt: item.alt || item.image_alt || getMediaAlt(item.image || undefined, `Footer certification ${index + 1}`),
    }))
    .filter((item) => item.imageUrl)

  const dynamicStyles = `
    :root {
      --background: ${mainBackground};
      --foreground: ${textColor};
      --card: ${secondaryBackground};
      --primary: ${colorHighlightText};
      --primary-foreground: ${buttonText};
      --secondary: ${secondaryBackground};
      --muted: ${mainBackground};
      --muted-foreground: ${textColor}cc;
      --border: ${colorHighlightText}33;
      --radius: 0.5rem;
      --button-bg: ${buttonBackground};
      --cta-bg: ${ctaBackground};
      --button-text: ${buttonText};
      --button-text-color: ${buttonTextColor};
      --color-main-btn: ${colorMainBtnText};
    }
  `

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageSeoTitle || page.title || site.site_name || site.name}</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
        <meta name="robots" content={site.allow_indexing ? 'index,follow' : 'noindex,nofollow'} />
        {htmlHeadContent && renderHeadTags(htmlHeadContent)}
        {renderSeoMarkup({
          data,
          isHomepage: Boolean(page.isHomepage),
          slug: page.slug,
          title: pageSeoTitle || page.title || site.site_name || site.name,
          description: metaDescription,
          h1: heroTitle,
          logoSize: site.logo_size,
          pageName: page.title,
          lang: page.lang || data.language_code,
          image: page.heroImage || page.hero_image || data.main_background_img,
          createdAt: page.createdAt,
          updatedAt: page.updatedAt,
          htmlHead: htmlHeadContent,
          faqs,
          faqSchema: Boolean(site.faq_schema),
        })}
      </Head>
      <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div>
        <header className="thz6x4s70ue8">
          <div className="kfvxi8beip6x">
            <div className="xlo78n9z6y0w">
              <div className="mkg6559bzosu">
                <a href={normalizeUrl(urlSite)}>
                  {getMediaUrl(page.logo || site.logo) ? (
                    <img src={getMediaUrl(page.logo || site.logo)} alt={getMediaAlt(page.logo, getMediaAlt(site.logo, siteName))} className="bjhz24z4x5oh" />
                  ) : (
                    <span className="q0brj480kj90">{siteName}</span>
                  )}
                </a>
              </div>
              <nav className={`u1bbz21uksio ${isMobileMenuOpen ? 'iura4j2e50mr' : ''}`}>
                <button
                  type="button"
                  className="aotk7il37nhp"
                  aria-label="Close menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <ul className="j2nu5gtge7ac">
                  {headerMenu.map((item, index) => (
                    <li key={item.id || index} className="cqeuwck1ep1d">
                      <a href={item.link && item.link.trim() ? item.link : redirectLink} className="rq87nifqbgin">
                        {item.label}
                        {item.submenu && item.submenu.length > 0 && <span className="sgnt94en1ccm">{'\u25BC'}</span>}
                      </a>
                      {item.submenu && item.submenu.length > 0 && (
                        <div className="c84ib9lxcj97">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subitem.id || subindex}
                              href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                            >
                              {subitem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="gvqqvetk8btg">
                {loginText && (
                  <button className="u0ivdp76whpm tmdk0xsxz331" onClick={() => { window.location.href = redirectLink }}>
                    {loginText}
                  </button>
                )}
                {registerText && (
                  <button className="u0ivdp76whpm tywtal2zg8p0" onClick={() => { window.location.href = redirectLink }}>
                    {registerText}
                  </button>
                )}
              </div>
              <button
                type="button"
                className="qqcbpt58uxrq"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main>
        <section
          className="k2slqgzr974g"
          style={{
            backgroundImage: backgroundImage
              ? `url(${backgroundImage})`
              : `linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)`,
          }}
        >
          <div className="l1pcock23vmb"></div>
          <div className="d8q9h7olag94"></div>
          <div className="u0yauvao0rph"></div>
          <div className="kfvxi8beip6x">
            <div className="e8slg38yrw7t">
              {heroBadge && <span className="qih7o2uw2btr">{heroBadge}</span>}
              <div className="nawcfyrxtezc">
                <h1 className="afucjh3jdxqh">{heroTitle}</h1>
                {heroSubtitle && <p className="rjzd1onxj4jb">{heroSubtitle}</p>}
                {(page.tagline || site.tagline) && (
                  <p className="bl7q9p6992w1">{page.tagline || site.tagline}</p>
                )}
              </div>
              {ctaText && (
                <button
                  className="u0ivdp76whpm tywtal2zg8p0 wxjmvklgw82j aol8h9arfnnr lyc2w2h1lrgf"
                  onClick={() => { window.location.href = redirectLink }}
                >
                  {ctaText}
                </button>
              )}
            </div>
          </div>
        </section>

        {processedContent && (
          <section className="cv1xd4ybbwah">
            <div className="kfvxi8beip6x">
              <div className="ti4f129prh4h" dangerouslySetInnerHTML={{ __html: wrapH2Sections(cleanInternalLinks(processedContent, data.url || data.name)) }} />
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section id="faq" className="p8pyxb7qv0e0">
            <div className="kfvxi8beip6x">
              <div className="ti4f129prh4h">
                {faqTitle && <h2 className="mvafee7zvuyd">{faqTitle}</h2>}
                <div className="od6psg2acumq">
                  {faqs.map((item, index) => {
                    const isOpen = openFaqIndex === index
                    return (
                      <div key={item.id || index} className="nji189y5czbe">
                        <div className="kqvgs48mpyzl" onClick={() => setOpenFaqIndex(isOpen ? null : index)}>
                          {item.question}
                          <span className={`vtokha3nusce ${isOpen ? 'iura4j2e50mr' : ''}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m6 9 6 6 6-6"></path>
                            </svg>
                          </span>
                        </div>
                        <div className={`ykonjktxelim ${isOpen ? 'iura4j2e50mr' : ''}`}>{item.answer}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        </main>

        <footer className="gp4fydw0k89e">
          <div className="kfvxi8beip6x">
            <div className="xypxlm7lspic">
              <div className="be74u2qp60aj">
                <div className="mkg6559bzosu">
                  <a href={normalizeUrl(urlSite)}>
                    {getMediaUrl(page.logo || site.logo) ? (
                      <img src={getMediaUrl(page.logo || site.logo)} alt={getMediaAlt(page.logo, getMediaAlt(site.logo, siteName))} className="bjhz24z4x5oh" />
                    ) : (
                      <span className="q0brj480kj90">{siteName}</span>
                    )}
                  </a>
                </div>
                <div className="l9v8zs42urm7">
                  {footerImages.length > 0 ? (
                    footerImages.map((item, index) => (
                      <a key={item.id || index} href={item.link || '#'} className="utm4dzp9bmaz" target="_blank" rel="nofollow">
                        <img src={item.imageUrl} alt={item.imageAlt} className="yeo1yxfbz7j2" />
                      </a>
                    ))
                  ) : (
                    <>
                      <div className="c3y17rwat968">FairPlay</div>
                      <div className="rv7hvxq73kea">18+</div>
                    </>
                  )}
                </div>
                <div className="m1vhkbe8ztby">
                  {footerMenu.map((item, index) => (
                    <div key={item.id || index} className="o7ewr58vhlt3">
                      <a
                        href={item.link && item.link.trim() ? item.link : redirectLink}
                        className="e7jqp8zxaw4v"
                      >
                        {item.label}
                      </a>
                      {item.submenu && item.submenu.length > 0 && (
                        <div className="v49rih4quftr">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subitem.id || subindex}
                              href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                            >
                              {subitem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="wv9z52amcaey">
                <p className="x9b0aqgod7w6">
                  {site.footer_text || `© ${year}. All rights reserved. ${siteName}.`}
                </p>
              </div>
            </div>
          </div>
        </footer>

        {(popupText || popupButtonText || popupLogo) && (
          <div className={`zw8l3bllahmg ${showPopup ? '' : 'ykgedsw745ux'}`}>
            <div className="kfvxi8beip6x">
              <div className="r2prea6k02o9">
                {popupLogo && (
                  <div className="mkg6559bzosu">
                    <img src={popupLogo} alt={getMediaAlt(page.popup_logo, getMediaAlt(site.popup_logo, 'Logo'))} className="bjhz24z4x5oh" />
                  </div>
                )}
                {popupText && <div className="v7nzl269f29j">{popupText}</div>}

                <div className="v914k5ejltdo">
                  {popupButtonText && (
                    <button
                      className="u0ivdp76whpm tywtal2zg8p0 lyc2w2h1lrgf"
                      onClick={() => { window.location.href = redirectLink }}
                    >
                      {popupButtonText}
                    </button>
                  )}
                  <button
                    className="vkp8cx3we9h6"
                    onClick={() => {
                      setShowPopup(false)
                      setIsPopupDismissed(true)
                    }}
                  >
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
