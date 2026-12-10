// SITE_URL is used for canonical URLs, the sitemap, Open Graph tags and structured data.
export const SITE_URL = 'https://aethar-tech.web.app'
export const FOUNDER_LINKEDIN = 'https://www.linkedin.com/in/selby-mashiki-974a58229/'
export const COMPANY_LINKEDIN = 'https://www.linkedin.com/company/aethar-techno/'

const RELEASES = 'https://github.com/Kolgrim33/aethar-tech/releases/download'

export const projects = [
  {
    id: 'hypora',
    name: 'Hypora',
    tagline: 'Your whole marketing team in one app.',
    kind: 'AI marketing',
    url: 'https://hypora.web.app',
    icon: '/img/hypora.webp',
    shots: ['/img/shots/hypora-1.webp', '/img/shots/hypora-2.webp', '/img/shots/hypora-3.webp'],
    color: '#38B6F0',
    glow: '#0B2540',
    summary:
      'Paste a product link or snap a photo. Hypora writes five posts in your shop’s voice, makes the images and videos, and tells you when to post, for small shops in Zimbabwe and South Africa. Start free with 30 ora every day.',
    platforms: ['Web'],
    category: 'BusinessApplication',
    os: 'Web',
  },
  {
    id: 'moro',
    name: 'Moro',
    tagline: 'Every visit counts.',
    kind: 'Loyalty rewards',
    url: 'https://moro.web.app',
    icon: '/img/moro.webp',
    shots: ['/img/shots/moro-2.webp', '/img/shots/moro-1.webp'],
    color: '#1FB57A',
    glow: '#0E5C3E',
    summary:
      'Moro turns paper punch cards into digital loyalty passports. Scan the QR code at the till, collect visits, and unlock bigger discounts the more often you come back to the shops you love.',
    platforms: ['Web'],
    category: 'BusinessApplication',
    os: 'Web',
  },
  {
    id: 'centium',
    name: 'Centium VPN',
    tagline: 'Your whole phone, through Tor.',
    kind: 'Privacy',
    url: 'https://centium.web.app',
    apk: 'https://github.com/Kolgrim33/centiumvpn/releases/latest',
    icon: '/img/centium.webp',
    shots: ['/img/shots/centium-3.webp', '/img/shots/centium-1.webp', '/img/shots/centium-4.webp'],
    color: '#6C5CFF',
    glow: '#2B2380',
    summary:
      'One tap sends every app on your phone through three Tor relays. No account, no logs, and if Tor ever drops, your traffic stops instead of leaking.',
    platforms: ['Android', 'Linux'],
    category: 'SecurityApplication',
    os: 'Android, Linux',
  },
  {
    id: 'mycharacter',
    name: 'MyCharacter AI',
    tagline: 'Characters who feel alive.',
    kind: 'AI companions',
    url: 'https://mycharacterai.web.app',
    apk: `${RELEASES}/mycharacter-v1.0.0/mycharacter-ai-1.0.0-arm64.apk`,
    icon: '/img/mycharacter.webp',
    shots: ['/img/shots/mycharacter-3.webp', '/img/shots/mycharacter-1.webp', '/img/shots/mycharacter-2.webp'],
    color: '#F2A93B',
    glow: '#5A2E6E',
    summary:
      'Airship captains, detectives, forest spirits and robots, ready to talk. Create your own with a face, a past and a way of speaking, and they’ll remember what matters.',
    platforms: ['Android'],
    category: 'EntertainmentApplication',
    os: 'Android',
  },
  {
    id: 'darkscan',
    name: 'DarkScan',
    tagline: 'Is this website trying to trick you?',
    kind: 'Browser extension',
    url: 'https://darkscan.web.app',
    icon: '/img/darkscan.webp',
    shots: ['/img/shots/darkscan-1.webp', '/img/shots/darkscan-2.webp'],
    color: '#E5484D',
    glow: '#2A1316',
    summary:
      'Click the icon on any page and DarkScan checks it for fake countdown timers, false scarcity, pre-ticked boxes and guilt-trip buttons, then scores it from 0 to 10. It runs entirely in your browser and sends nothing anywhere. Coming soon to the Chrome Web Store.',
    platforms: ['Chrome'],
    category: 'BrowserApplication',
    os: 'Chrome',
  },
]

// Apps we made for other organisations. They are listed, but not as our own products.
export const partnerProjects = [
  {
    id: 'zas',
    name: 'ZAS',
    tagline: 'The southern sky, from Zimbabwe.',
    kind: 'Made for the Zimbabwe Astronomical Society',
    owner: 'Zimbabwe Astronomical Society',
    url: 'https://zas-explore-universe.web.app',
    apk: `${RELEASES}/zas-v0.1.0/zas-astronomy-0.1.0-arm64.apk`,
    icon: '/img/zas.webp',
    shots: ['/img/shots/zas-2.webp', '/img/shots/zas-1.webp', '/img/shots/zas-5.webp'],
    color: '#FFFFFF',
    glow: '#1A1F4D',
    summary:
      'We designed and built the official app of the Zimbabwe Astronomical Society. It shows what’s up tonight over your town, every eclipse and meteor shower, and short courses with certificates.',
    platforms: ['Android', 'Web'],
    category: 'EducationalApplication',
    os: 'Android, Web',
  },
]
