// Shared layout for every page: banner, header, footer, WhatsApp button.
// Page content lives in src/pages/<key>.<lang>.html.

export const LIVE = 'https://eca.edu.co';
export const ADMISSIONS_DAY = 'https://sis.factsmgt.com/admissions-parent/inquire?districtCode=ELCAM-COL&amp;memberId=1064';
export const FACTS_PORTAL = 'https://sis.factsmgt.com/family-portal/en-us/?DistrictCode=elcam-col';
export const WHATSAPP = 'https://wa.me/573175140602';

// Every built page, with its English and Spanish URL. `section` drives the
// highlighted menu item, so subpages light up their parent.
export const ROUTES = {
  'home':          { en: '/',                            es: '/es/',                    section: 'home' },
  'about':         { en: '/about/',                      es: '/es/nosotros/',           section: 'about' },
  'our-story':     { en: '/our-story/',                  es: '/es/nuestra-historia/',   section: 'about' },
  'leadership':    { en: '/meet-our-leadership-staff/',  es: '/es/liderazgo-y-equipo/', section: 'about' },
  'admissions':    { en: '/admissions/',                 es: '/es/admisiones/',         section: 'admissions' },
  'tuition':       { en: '/admissions/tuition-and-fees/', es: '/es/admisiones/costos/', section: 'admissions' },
  'academics':     { en: '/academics/',                  es: '/es/academico/',          section: 'academics' },
  'student-life':  { en: '/student-life/',               es: '/es/vida-estudiantil/',   section: 'student-life' },
  'service':       { en: '/service/',                    es: '/es/servicio/',           section: 'student-life' },
  'mission-trips': { en: '/mission-trips/',              es: '/es/viajes-misioneros/',  section: 'student-life' },
  'work':          { en: '/work-at-eca/',                es: '/es/trabaje-en-eca/',     section: 'work' },
  'donate':        { en: '/donate/',                     es: '/es/donar/',              section: 'donate' },
  'parents':       { en: '/parents/',                    es: '/es/padres/',             section: 'community' },
  'alumni':        { en: '/alumni/',                     es: '/es/egresados/',          section: 'community' },
};

const T = {
  en: {
    skip: 'Skip to content',
    banner: '<strong>Design sample by Haneul Studio,</strong> not the official ECA site.',
    homeLabel: 'ECA, El Camino Academy home',
    main: 'Main', menu: 'Menu', menuBtn: 'Menu',
    nav: { about: 'About', admissions: 'Admissions', academics: 'Academics', 'student-life': 'Student Life', work: 'Work at ECA', donate: 'Donate', community: 'Community' },
    parents: 'Parents', alumni: 'Alumni', staff: 'Staff portal',
    otherLang: 'es', otherShort: 'ES', otherLabel: 'ES: ver esta página en español',
    contact: 'Contact', address: 'Calle 221 # 52-02<br>Bogotá, Colombia 111166',
    fromUS: '(from the U.S.)', hours: 'Office hours', hoursText: '7:00 a.m. to 4:00 p.m., <span class="nowrap">Mon–Fri</span>',
    quick: 'Quick links', payments: 'Online payments', facts: 'FACTS Family Portal', lunch: 'Lunch &amp; snacks', financial: 'Financial information',
    involved: 'Get involved', careers: 'Careers', follow: 'Follow ECA',
    legal: 'Design sample by Haneul Studio, not the official ECA site. Photos and illustrations are placeholders.',
    icons: 'Icons: Lucide (ISC) and Simple Icons (CC0).',
    wa: 'Admissions', waLabel: 'Admissions chat on WhatsApp',
    suffix: ' (design sample)',
  },
  es: {
    skip: 'Saltar al contenido',
    banner: '<strong>Muestra de diseño de Haneul Studio,</strong> no es el sitio oficial de ECA.',
    homeLabel: 'ECA, El Camino Academy inicio',
    main: 'Principal', menu: 'Menú', menuBtn: 'Menú',
    nav: { about: 'Nosotros', admissions: 'Admisiones', academics: 'Académico', 'student-life': 'Vida estudiantil', work: 'Trabaje en ECA', donate: 'Donar', community: 'Comunidad' },
    parents: 'Padres', alumni: 'Egresados', staff: 'Portal del personal',
    otherLang: 'en', otherShort: 'EN', otherLabel: 'EN: view this page in English',
    contact: 'Contacto', address: 'Calle 221 # 52-02<br>Bogotá, Colombia 111166',
    fromUS: '(desde EE. UU.)', hours: 'Horario de oficina', hoursText: '7:00 a.&nbsp;m. a 4:00 p.&nbsp;m., <span class="nowrap">lunes a viernes</span>',
    quick: 'Enlaces rápidos', payments: 'Pagos en línea', facts: 'Portal de familias FACTS', lunch: 'Almuerzos y refrigerios', financial: 'Información financiera',
    involved: 'Participe', careers: 'Trabaje con nosotros', follow: 'Síganos',
    legal: 'Muestra de diseño de Haneul Studio, no es el sitio oficial de ECA. Las fotos y las ilustraciones son provisionales.',
    icons: 'Íconos: Lucide (ISC) y Simple Icons (CC0).',
    wa: 'Admisiones', waLabel: 'Admisiones por WhatsApp',
    suffix: ' (muestra de diseño)',
  },
};

export function layout({ lang, key, title, description, body, icon }) {
  const t = T[lang];
  const r = ROUTES[key];
  const other = t.otherLang;
  const L = k => ROUTES[k][lang];
  const cur = s => (r.section === s ? ' aria-current="page"' : '');
  const curPage = k => (key === k ? ' aria-current="page"' : '');
  const sections = ['about', 'admissions', 'academics', 'student-life', 'work', 'donate'];

  const navLinks = sections.map(s => `<a href="${L(s)}"${cur(s)}>${t.nav[s]}</a>`).join('\n      ');

  return `<!DOCTYPE html>
<html lang="${lang === 'es' ? 'es-CO' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}${t.suffix}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#011b3a">
<link rel="icon" href="/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" hreflang="${other}" href="${r[other]}">
<link rel="preload" href="/assets/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
<script>document.documentElement.classList.add('js')</script>
<script src="/assets/js/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>

<div class="sample-banner" role="note">${t.banner}</div>

<div class="env" aria-hidden="true"><div class="env__glow"></div></div>

<header class="site-header wrap">
  <div class="bar">
    <a class="mark" href="${L('home')}" aria-label="${t.homeLabel}"><img class="mark__logo" src="/assets/brand/eca-logo.png" width="551" height="194" alt=""> <span class="mark__sub">El Camino Academy</span></a>
    <nav class="nav" aria-label="${t.main}">
      ${navLinks}
      <details class="drop">
        <summary${cur('community')}>${t.nav.community} ${icon('chevron-down')}</summary>
        <div class="drop__panel">
          <a href="${L('parents')}"${curPage('parents')}>${t.parents}</a>
          <a href="${L('alumni')}"${curPage('alumni')}>${t.alumni}</a>
          <a href="https://staff.eca.edu.co/home">${t.staff} ${icon('external-link')}</a>
        </div>
      </details>
    </nav>
    <a class="lang" href="${r[other]}" hreflang="${other}" lang="${other}" aria-label="${t.otherLabel}">${t.otherShort}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-sheet">${t.menuBtn}</button>
  </div>
  <nav class="sheet" id="menu-sheet" aria-label="${t.menu}" hidden>
    <a href="${L('home')}"${curPage('home')}>${lang === 'es' ? 'Inicio' : 'Home'}</a>
    ${sections.map(s => `<a href="${L(s)}"${curPage(s)}>${t.nav[s]}</a>`).join('\n    ')}
    <a href="${L('parents')}"${curPage('parents')}>${t.parents}</a>
    <a href="${L('alumni')}"${curPage('alumni')}>${t.alumni}</a>
    <a href="https://staff.eca.edu.co/home">${t.staff}</a>
  </nav>
</header>

<main id="main">
${body}
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer__grid">
      <div>
        <p class="footer__mark"><img src="/assets/brand/eca-logo-light.png" width="551" height="194" alt="ECA"></p>
        <p>El Camino Academy</p>
        <ul class="footer__social">
          <li><a href="https://www.facebook.com/ElCaminoAcademy/" aria-label="Facebook">${icon('brand-facebook')}</a></li>
          <li><a href="https://www.instagram.com/elcaminoacademy/" aria-label="Instagram">${icon('brand-instagram')}</a></li>
        </ul>
      </div>
      <div>
        <h2>${t.contact}</h2>
        <address class="footer__contact">
          <span>${icon('map-pin')}<span>${t.address}</span></span>
          <a href="tel:+16308619748">${icon('phone')}<span>+1 630 861-9748 ${t.fromUS}</span></a>
          <a href="tel:+573142190968">${icon('phone')}<span>+57 314 219-0968</span></a>
          <a href="tel:+576017422330">${icon('phone')}<span>+57 601 742-2330</span></a>
          <a href="mailto:eca@eca.edu.co">${icon('mail')}<span>eca@eca.edu.co</span></a>
          <span>${icon('clock')}<span>${t.hours}: ${t.hoursText}</span></span>
        </address>
      </div>
      <div>
        <h2>${t.quick}</h2>
        <ul class="footer__links">
          <li><a href="${LIVE}/online-payments/">${t.payments}</a></li>
          <li><a href="${FACTS_PORTAL}">${t.facts}</a></li>
          <li><a href="${LIVE}/student-life/lunch-and-snacks/">${t.lunch}</a></li>
          <li><a href="${LIVE}/financial-information/">${t.financial}</a></li>
        </ul>
      </div>
      <div>
        <h2>${t.involved}</h2>
        <ul class="footer__links">
          <li><a href="${L('admissions')}">${t.nav.admissions}</a></li>
          <li><a href="${L('work')}">${t.careers}</a></li>
          <li><a href="${L('donate')}">${t.nav.donate}</a></li>
        </ul>
      </div>
    </div>
    <p class="footer__legal">${t.legal} ${t.icons}</p>
  </div>
</footer>

<a class="wa" href="${WHATSAPP}" aria-label="${t.waLabel}">${icon('brand-whatsapp')}<span>${t.wa}</span></a>
</body>
</html>
`;
}
