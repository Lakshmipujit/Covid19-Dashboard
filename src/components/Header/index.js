import {Link, useLocation} from 'react-router-dom'
import './index.css'

const Header = () => {
  const location = useLocation()

  const isHome = location.pathname === '/'
  const isAbout = location.pathname === '/about'

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo" testid="appLogo">
          COVID19INDIA
        </Link>

        <nav className="header-nav">
          <ul className="header-nav-list" testid="headerUnorderedList">
            <li>
              <Link
                to="/"
                testid="homePageButton"
                className={`header-nav-link ${isHome ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                testid="aboutPageButton"
                className={`header-nav-link ${isAbout ? 'active' : ''}`}
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
