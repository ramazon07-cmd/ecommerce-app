import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Search, User, LogOut, Menu, X, Zap } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const totalItems = useCartStore((s) => s.totalItems)()
  const { isAuthenticated, user, logout } = useAuthStore()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
    }
  }

  return (
    <nav style={{ background: 'rgba(14,14,14,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}
      className="sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--brand)' }}>
              <Zap size={16} color="white" fill="white" />
            </div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.25rem', color: 'var(--text)' }}>
              VOLT<span style={{ color: 'var(--brand)' }}>SHOP</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/products" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              Shop
            </Link>
            <Link to="/products?featured=true" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              Featured
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  autoFocus
                  className="input-field"
                  style={{ width: '220px', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button type="button" onClick={() => setSearchOpen(false)} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                <Search size={20} />
              </button>
            )}

            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', color: 'var(--text-muted)', textDecoration: 'none', padding: '0.4rem', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: 'var(--brand)', color: 'white', borderRadius: '999px', width: '18px', height: '18px', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/profile" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                  <User size={18} />{user?.username}
                </Link>
                <button onClick={logout} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Login</Link>
                <Link to="/register" className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Sign Up</Link>
              </div>
            )}

            {/* Mobile Menu */}
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: 'var(--text)', background: 'none', border: 'none', cursor: 'pointer' }}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{ borderTop: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <div className="flex flex-col gap-3 pt-3">
              <Link to="/products" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text)', textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>Shop</Link>
              <Link to="/products?featured=true" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text)', textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>Featured</Link>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text)', textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>Profile</Link>
                  <button onClick={() => { logout(); setMenuOpen(false) }} style={{ color: 'var(--brand)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text)', textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>Login</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} style={{ color: 'var(--brand)', textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
