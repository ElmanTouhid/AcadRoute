
import { useEffect, useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '@/firebase'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser?.emailVerified) {
        setUser(currentUser)
      } else {
        setUser(null)
      }
    })

    return () => unsubscribe()
  }, [])

  async function handleSignOut() {
    try {
      await signOut(auth)
      setMenuOpen(false)
      navigate('/')
    } catch (error) {
      console.error('Sign out failed:', error)
    }
  }

  const navLinks = [
    { name: 'Home', path: '/', end: true },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Notes', path: '/notes' },
  ]

  return (
    <>
      <style>{`
        .navbar {
          width: 100%;
          padding: 18px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #101a33;
          color: white;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          position: relative;
          z-index: 100;
        }

        .navbar-brand {
          font-size: 24px;
          font-weight: 800;
          color: white;
          text-decoration: none;
          letter-spacing: -1px;
        }

        .navbar-brand span {
          color: #65a5ff;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .navbar-links a {
          color: #b9c4d8;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: 0.2s;
        }

        .navbar-links a:hover,
        .navbar-links a.active {
          color: #65a5ff;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .navbar-actions a {
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 8px;
          transition: 0.2s;
        }

        .login-link {
          color: white;
        }

        .register-link {
          color: white;
          background: #3478f6;
        }

        .register-link:hover {
          background: #2464d8;
        }

        .navbar-email {
          color: #b9c4d8;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .logout-button {
          color: white;
          background: #3478f6;
          border: 0;
          padding: 10px 18px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .logout-button:hover {
          background: #2464d8;
        }

        .menu-toggle {
          display: none;
          background: transparent;
          border: 0;
          color: white;
          font-size: 25px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 16px 5%;
            flex-wrap: wrap;
          }

          .menu-toggle {
            display: block;
          }

          .navbar-links,
          .navbar-actions {
            display: none;
            width: 100%;
          }

          .navbar-links.open,
          .navbar-actions.open {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 18px;
            padding-top: 20px;
          }
        }
      `}</style>

      <header className="navbar">
        <Link to="/" className="navbar-brand">
          Acad<span>Route</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'active' : ''
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className={`navbar-actions ${menuOpen ? 'open' : ''}`}>
          {user ? (
            <>
              <span className="navbar-email">
                {user.email}
              </span>

              <button
                className="logout-button"
                onClick={handleSignOut}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="login-link"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="register-link"
                onClick={() => setMenuOpen(false)}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  )
}

export default Navbar
