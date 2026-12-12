import Icon from '../common/Icon'
import { pages } from '../../data/navigation'
import logo from '../../assets/akash-house-planning-logo.png'

export default function Header({ activePage, isMenuOpen, isScrolled, onNavigate, onToggleMenu }) {
  return (
    <header className={`topbar${isScrolled ? ' scrolled' : ''}`}>
      <button className="brand" onClick={() => onNavigate('home')} aria-label="Go home">
        <img className="brand-logo" src={logo} alt="Akash House Planning logo" />
        <span>
          <b>AKASH HOUSE PLANNING</b>
          <small>HOUSE PLANNING & DESIGN</small>
        </span>
      </button>

      <button className="menu-btn" onClick={onToggleMenu} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
        <i />
        <i />
      </button>

      <nav className={isMenuOpen ? 'open' : ''}>
        {pages.map((item) => (
          <button key={item} className={activePage === item ? 'active' : ''} onClick={() => onNavigate(item)}>
            {item}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <a
          className="instagram-btn"
          href="https://www.instagram.com/akash.houseplanning?igsi=eHJ4eGljZ2NwMzRi"
          target="_blank"
          rel="noreferrer"
          aria-label="Connect with Akash House Planning on Instagram"
        >
          <Icon type="instagram" />
          Instagram
        </a>
        <button className="quote-btn" onClick={() => onNavigate('contact')}>
          Start a project <Icon type="arrow" />
        </button>
      </div>
    </header>
  )
}
