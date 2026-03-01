import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [screen, setScreen] = useState('home')
  const [balance, setBalance] = useState(100000)
  const [history, setHistory] = useState([])

  const navigate = useCallback((s) => {
    // Separate screen name from URL parameters
    const screenName = s.split('?')[0]
    setScreen(screenName)
    // Update URL hash to preserve parameters
    window.location.hash = s
  }, [])

  const addTransaction = useCallback((tx) => {
    setHistory(h => [tx, ...h])
  }, [])

  const credit = useCallback((amount, meta) => {
    setBalance(b => b + amount)
    addTransaction({ type: 'credit', amount, ...meta, id: txnId(), ts: new Date() })
  }, [addTransaction])

  const debit = useCallback((amount, meta) => {
    setBalance(b => Math.max(0, b - amount))
    addTransaction({ type: 'debit', amount, ...meta, id: txnId(), ts: new Date() })
  }, [addTransaction])

  return (
    <AppContext.Provider value={{ screen, navigate, balance, history, credit, debit }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)

// ── Utilities ──────────────────────────────────────
export const fmt = (n) =>
  '$' + Math.max(0, n).toLocaleString('es-CO')

export const fmtDate = (d) =>
  new Date(d).toLocaleString('es-CO', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  })

export const txnId = () =>
  'TXN-' + Math.random().toString(36).substr(2, 8).toUpperCase()

export const genBreBKey = (amount) =>
  `CIVICA-${Math.floor(amount / 1000)}K-${Math.random().toString(36).substr(2, 6).toUpperCase()}`

export const genQrHandle = () =>
  `qr:${crypto.randomUUID().split('-')[0]}@metro.breb.co`

export const parseAmount = (str) => {
  const raw = String(str).replace(/[\$\.\s,]/g, '')
  return parseInt(raw) || 0
}
