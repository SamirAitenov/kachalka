const NAV_LINKS = [
  { href: '#about', label: 'О проекте' },
  { href: '#guide', label: 'Программы' },
  { href: '#nutrition', label: 'Питание' },
  { href: '#reviews', label: 'Отзывы' },
]

const SOCIALS = [
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'Telegram', href: '#', icon: 'telegram' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
  { label: 'VK', href: '#', icon: 'vk' },
]

function SocialIcon({ icon }) {
  switch (icon) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
          <path d="M21 4.5 3 11.3l6 2.1M21 4.5 15.8 20l-4.8-7.6M21 4.5 9 14.4v5.1l3-3.2" />
        </svg>
      )
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10.3 9 5 3-5 3Z" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'vk':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4c.3 8 4 12.5 8 12.5m0 0V12M12 16.5c4-.2 7.6-4.5 8-12.5M8.2 8.5c.5 3 2 4.6 3.8 5.2M15.8 8.5c-.4 2.6-1.6 4.3-3 5" />
        </svg>
      )
    default:
      return null
  }
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo">
            КАЧАЛКА<span className="footer__logo-dot">.</span>
          </a>
          <p className="footer__tagline">Гид по тренировкам, питанию и спортпиту — для новичков и не только.</p>
        </div>

        <nav className="footer__nav" aria-label="Разделы сайта">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          {SOCIALS.map((social) => (
            <a key={social.label} href={social.href} className="footer__social" aria-label={social.label}>
              <SocialIcon icon={social.icon} />
            </a>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Качалка. Все права защищены.</p>
        <p className="footer__credit">Учебный проект-портфолио</p>
      </div>
    </footer>
  )
}

export default Footer
