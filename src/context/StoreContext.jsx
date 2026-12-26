import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'
import { getProduct } from '../data/products'

const StoreContext = createContext(null)

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('sagar_cart_v1', []))
  const [wishlist, setWishlist] = useState(() => load('sagar_wishlist_v1', []))
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [compareIds, setCompareIds] = useState(() => load('sagar_compare_v1', ['sagar-s1', 'sagar-s1-pro', 'sagar-ultra']))
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    api.getSession().then(setUser)
    api.getOrders().then(setOrders)
  }, [])

  useEffect(() => {
    try { localStorage.setItem('sagar_cart_v1', JSON.stringify(cart)) } catch { /* ignore */ }
  }, [cart])

  useEffect(() => {
    try { localStorage.setItem('sagar_wishlist_v1', JSON.stringify(wishlist)) } catch { /* ignore */ }
  }, [wishlist])

  useEffect(() => {
    try { localStorage.setItem('sagar_compare_v1', JSON.stringify(compareIds)) } catch { /* ignore */ }
  }, [compareIds])

  const toast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200)
  }, [])

  const addToCart = useCallback((productId, variantIndex = 0, colorIndex = 0, qty = 1, openDrawer = true) => {
    const product = getProduct(productId)
    if (!product) return
    const variant = product.variants[variantIndex] || product.variants[0]
    const color = product.colors?.[colorIndex] || product.colors?.[0]
    const key = `${productId}__${variantIndex}__${colorIndex}`

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item))
      }
      return [...prev, {
        key,
        productId,
        title: product.name,
        variantLabel: variant.ram
          ? `${variant.ram} RAM · ${variant.storage}`
          : color?.name || 'Standard',
        colorName: color?.name || '—',
        price: variant.price,
        mrp: variant.mrp,
        imageId: productId,
        qty,
      }]
    })
    toast(`${product.name} added to cart`)
    if (openDrawer) setCartOpen(true)
  }, [toast])

  const updateQty = useCallback((key, qty) => {
    setCart((prev) => qty <= 0
      ? prev.filter((item) => item.key !== key)
      : prev.map((item) => (item.key === key ? { ...item, qty } : item)))
  }, [])

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
    toast('Removed from cart', 'info')
  }, [toast])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId)
      toast(exists ? 'Removed from wishlist' : 'Saved to wishlist', 'info')
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    })
  }, [toast])

  const login = useCallback(async (credentials) => {
    const session = await api.login(credentials)
    setUser(session)
    toast(`Welcome back, ${session.name.split(' ')[0]}`)
    return session
  }, [toast])

  const register = useCallback(async (details) => {
    const session = await api.register(details)
    setUser(session)
    toast(`Welcome to SAGAR, ${session.name.split(' ')[0]}`)
    return session
  }, [toast])

  const logout = useCallback(async () => {
    await api.logout()
    setUser(null)
    toast('Signed out', 'info')
  }, [toast])

  const placeOrder = useCallback(async (checkout) => {
    const order = await api.createOrder({
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      ...checkout,
    })
    setOrders((prev) => [order, ...prev])
    setCart([])
    return order
  }, [cart])

  const toggleCompare = useCallback((productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId)
      if (prev.length >= 4) {
        toast('Compare up to 4 smartphones at once', 'info')
        return prev
      }
      return [...prev, productId]
    })
  }, [toast])

  const value = useMemo(() => ({
    cart,
    cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
    cartTotal: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    cartSavings: cart.reduce((sum, item) => sum + (item.mrp - item.price) * item.qty, 0),
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted: (id) => wishlist.includes(id),
    user,
    login,
    register,
    logout,
    orders,
    placeOrder,
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    compareIds,
    toggleCompare,
    toasts,
    toast,
  }), [
    cart, addToCart, updateQty, removeFromCart, clearCart, wishlist, toggleWishlist,
    user, login, register, logout, orders, placeOrder, cartOpen, searchOpen,
    compareIds, toggleCompare, toasts, toast,
  ])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
