import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Register() {
  // ── State: store what user types in the form ──────────────
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')     // error message to show user
  const [loading,  setLoading]  = useState(false)  // true while waiting for API

  const { login }   = useAuth()    // login function from context
  const navigate    = useNavigate() // used to redirect to another page

  // ── Handle form submit ────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    // e.preventDefault() stops the page from refreshing on form submit

    setError('')      // clear previous errors
    setLoading(true)  // show loading state

    try {
      // Call our backend register API
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password
      })
      // res.data = { _id, name, email, token }

      login(res.data)     // save user + token in context & localStorage
      navigate('/tasks')  // redirect to tasks page

    } catch (err) {
      // err.response.data.message = error message from our Express server
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false) // always stop loading whether success or error
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join TaskBuddy today</p>

        {/* Show error message if any */}
        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Name</label>
            <input
              style={styles.input}
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              // onChange fires every time user types a character
              // e.target.value = what's currently in the input box
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="Min 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p style={styles.link}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

// ── Simple inline styles ──────────────────────────────────────
const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5' },
  card:      { backgroundColor: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' },
  title:     { margin: '0 0 4px', fontSize: '24px', fontWeight: '700', color: '#1a1a2e' },
  subtitle:  { margin: '0 0 24px', color: '#888' },
  field:     { marginBottom: '16px' },
  label:     { display: 'block', marginBottom: '6px', fontWeight: '500', color: '#444' },
  input:     { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px', boxSizing: 'border-box', outline: 'none' },
  button:    { width: '100%', padding: '12px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' },
  error:     { backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' },
  link:      { textAlign: 'center', marginTop: '16px', color: '#888' }
}

export default Register
