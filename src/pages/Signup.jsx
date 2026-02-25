import { useState } from 'react'

function Signup({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = onSignup({ name, email, password, role })
    if (!result.ok) {
      setError(result.message)
      return
    }
    setError('')
  }

  return (
    <main className="auth-wrap">
      <section className="auth-card">
        <h2>Signup</h2>
        <p>Create an account to start nutrition tracking.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          {error ? <p className="error-text">{error}</p> : null}
          <button type="submit">Signup</button>
        </form>
        <button type="button" className="ghost-btn" onClick={onSwitchToLogin}>
          Already have an account
        </button>
      </section>
    </main>
  )
}

export default Signup
