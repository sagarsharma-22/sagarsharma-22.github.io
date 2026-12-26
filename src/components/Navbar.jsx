import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X, LogOut, Package } from 'lucide-react'
import Brand from './Brand'
import { useStore } from '../context/StoreContext'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Smartphones', to: '/smartphones' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Compare', to: '/compare' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [openMenuPath, setOpenMenuPath] = useState(null)
  const [openAccountPath, setOpenAccountPath] = useState(null)
  const { cartCount, wishlist, setCartOpen, setSearchOpen, user, logout } = useStore()
  const location = useLocation()
  const navigate = useNavigate()
  const mobileOpen = openMenuPath === location.pathname
  const accountOpen = openAccountPath === location.pathname

  const toggleMobile = () => setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname))
  const toggleAccount = () => setOpenAccountPath((prev) => (prev === location.pathname ? null : location.pathname))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || location.pathname !== '/'
            ? 'border-b border-white/8 bg-[#090B12]/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,.25)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <Brand />

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#246BFD] to-[#8055FF]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="grid h-10 w-10 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Search size={19} strokeWidth={1.8} />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              className="relative hidden h-10 w-10 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white sm:grid"
            >
              <Heart size={19} strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-[#8055FF]" />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ShoppingBag size={19} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#246BFD] px-1 font-mono text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={toggleAccount}
                  className="ml-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#246BFD] to-[#8055FF] text-[11px]">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                </button>
                {accountOpen && (
                  <div className="glass absolute right-0 mt-3 w-52 rounded-2xl p-2 shadow-2xl">
                    <div className="border-b border-white/10 px-3 py-2.5">
                      <p className="text-sm font-semibold">{user.name}</p>
                      <p className="truncate text-xs text-white/50">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/orders')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm text-white/80 hover:bg-white/10"
                    >
                      <Package size={16} /> My Orders
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/wishlist')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm text-white/80 hover:bg-white/10"
                    >
                      <Heart size={16} /> Wishlist
                    </button>
                    <button
                      type="button"
                      onClick={logout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm text-[#FF8A8A] hover:bg-white/10"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="ml-1 hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#246BFD] hover:bg-[#246BFD]/20 sm:inline-flex"
              >
                <User size={14} /> Login
              </Link>
            )}

            <button
              type="button"
              onClick={toggleMobile}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-[#090B12]/80 backdrop-blur-sm" onClick={toggleMobile} />
        <nav
          aria-label="Mobile"
          className={`absolute inset-x-0 top-[74px] max-h-[calc(100vh-74px)] overflow-y-auto border-b border-white/10 bg-[#0D111C] px-5 pb-8 pt-4 transition-transform duration-300 ${
            mobileOpen ? 'translate-y-0' : '-translate-y-6'
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `block border-b border-white/6 py-3.5 font-display text-lg font-medium ${isActive ? 'text-[#7FA8FF]' : 'text-white/85'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <Link to="/wishlist" className="btn-outline !py-3">
              <Heart size={16} /> Wishlist ({wishlist.length})
            </Link>
            {user ? (
              <Link to="/orders" className="btn-primary !py-3">
                <Package size={16} /> My Orders
              </Link>
            ) : (
              <Link to="/login" className="btn-primary !py-3">
                <User size={16} /> Login / Register
              </Link>
            )}
          </div>
        </nav>
      </div>
    </>
  )
}
