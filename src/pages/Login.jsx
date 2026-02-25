import { useState } from 'react'

function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = onLogin({ email, password })
    if (!result.ok) {
      setError(result.message)
      return
    }
    setError('')
  }

  return (
    <main className="auth-wrap">
      <section className="auth-card">
        <h2>Login</h2>
        <p>Sign in to continue to your dashboard.</p>
        <form onSubmit={handleSubmit} className="auth-form">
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
            required
          />
          {error ? <p className="error-text">{error}</p> : null}
          <button type="submit">Login</button>
        </form>
        <button type="button" className="ghost-btn" onClick={onSwitchToSignup}>
          Create new account
        </button>
      </section>
    </main>
  )
}

export default Login
