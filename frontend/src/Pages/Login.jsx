import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const user = await login(form)
      navigate(user.role === 'admin' ? '/admin' : '/user')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f7f4fb' }}>
      <form onSubmit={submit} className="card p-4 shadow" style={{ width: 'min(420px, 90vw)' }}>
        <h2 className="text-center mb-4" style={{ color: '#4b1f8e' }}>Login</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <input className="form-control mb-3" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="form-control mb-3" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="btn w-100 text-white" style={{ background: '#4b1f8e' }} disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        <p className="text-center mt-3 mb-0">No account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  )
}
