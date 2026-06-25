import { createContext, useContext, useState } from 'react'

// ── Step 1: Create the context ───────────────────────────────
// Context = a global storage box that any component can read from
const AuthContext = createContext()

// ── Step 2: Create the Provider ──────────────────────────────
// Provider = the component that wraps our app and provides the global data
export const AuthProvider = ({ children }) => {

  // user = the logged in user's data (null if not logged in)
  // We check localStorage first — so if user refreshes page, they stay logged in
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
    // JSON.parse converts the string back to an object
  })

  // ── login function ────────────────────────────────────────
  // called after successful login/register API response
  const login = (userData) => {
    setUser(userData)                                    // save in state
    localStorage.setItem('user', JSON.stringify(userData)) // save in browser storage
    // JSON.stringify converts object to string (localStorage only stores strings)
    // now even if user refreshes the page, they stay logged in
  }

  // ── logout function ───────────────────────────────────────
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user') // remove from browser storage
  }

  return (
    // value = everything we want to share with ALL components
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
      {/* children = everything inside <AuthProvider> in main.jsx */}
    </AuthContext.Provider>
  )
}

// ── Step 3: Create a custom hook ─────────────────────────────
// Instead of writing useContext(AuthContext) every time,
// we create useAuth() shortcut
export const useAuth = () => useContext(AuthContext)

// Usage in any component:
// const { user, login, logout } = useAuth()
