/**
 * SAGAR API service layer.
 *
 * This implementation persists to localStorage so the storefront works out of the box.
 * To connect a real backend, set VITE_API_BASE_URL and replace the storage helpers
 * below with fetch() calls to your REST/GraphQL endpoints. All callers use the same
 * async signatures, so no UI changes are required.
 */

import { products, accessories } from '../data/products'

const KEYS = {
  users: 'sagar_users_v1',
  session: 'sagar_session_v1',
  orders: 'sagar_orders_v1',
  newsletter: 'sagar_newsletter_v1',
  messages: 'sagar_messages_v1',
}

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage may be unavailable in private browsing; continue in-memory.
  }
}

const delay = (ms = 260) => new Promise((resolve) => setTimeout(resolve, ms))

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export const api = {
  async getProducts() {
    await delay(80)
    return [...products, ...accessories]
  },

  async login({ email, password }) {
    await delay()
    const users = read(KEYS.users, [])
    const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!user || user.password !== password) {
      throw new Error('Invalid email or password. Please try again.')
    }
    const session = { id: user.id, name: user.name, email: user.email }
    write(KEYS.session, session)
    return session
  },

  async register({ name, email, password }) {
    await delay()
    const users = read(KEYS.users, [])
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error('An account with this email already exists. Please sign in.')
    }
    const user = {
      id: `usr_${Date.now().toString(36)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    }
    write(KEYS.users, [...users, user])
    const session = { id: user.id, name: user.name, email: user.email }
    write(KEYS.session, session)
    return session
  },

  async getSession() {
    return read(KEYS.session, null)
  },

  async logout() {
    write(KEYS.session, null)
  },

  /**
   * Demo payment gateway: no real charge is made.
   * A production integration should tokenise cards via Razorpay / Stripe / Cashfree
   * on the server and only pass a payment intent ID into this call.
   */
  async createOrder({ items, total, customer, paymentMethod }) {
    await delay(600)
    const orders = read(KEYS.orders, [])
    const order = {
      id: `SG${Date.now().toString().slice(-9)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      items,
      total,
      customer,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'Pay on Delivery' : 'Demo Payment Approved',
      timeline: [
        { label: 'Order Confirmed', at: new Date().toISOString(), done: true },
        { label: 'Quality Check & Packing', at: null, done: false },
        { label: 'Shipped via SAGAR Express', at: null, done: false },
        { label: 'Out for Delivery', at: null, done: false },
        { label: 'Delivered', at: null, done: false },
      ],
    }
    write(KEYS.orders, [order, ...orders])
    return order
  },

  async getOrders() {
    await delay(100)
    return read(KEYS.orders, [])
  },

  async getOrder(id) {
    await delay(100)
    return read(KEYS.orders, []).find((o) => o.id === id) || null
  },

  async subscribeNewsletter(email) {
    await delay()
    const list = read(KEYS.newsletter, [])
    if (!list.includes(email.trim().toLowerCase())) {
      write(KEYS.newsletter, [...list, email.trim().toLowerCase()])
    }
    return { ok: true }
  },

  async sendMessage(message) {
    await delay()
    const list = read(KEYS.messages, [])
    write(KEYS.messages, [...list, { ...message, at: new Date().toISOString() }])
    return { ok: true }
  },
}
