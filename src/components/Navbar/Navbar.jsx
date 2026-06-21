import { NavLink, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="/" aria-label="Go to dashboard home">
          Go Business
        </a>
        <nav aria-label="Primary" className="sr-only">
          <NavLink to="/">Home</NavLink>
        </nav>
        <div className="navbar__actions">
          <button type="button" className="navbar__try-free">
            Try for free
          </button>
          <button type="button" className="navbar__logout" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
