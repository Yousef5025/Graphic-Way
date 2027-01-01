import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await register(form)
      navigate('/user')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f7f4fb' }}>
      <form onSubmit={submit} className="card p-4 shadow" style={{ width: 'min(420px, 90vw)' }}>
        <h2 className="text-center mb-4" style={{ color: '#4b1f8e' }}>Create Account</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <input className="form-control mb-3" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="form-control mb-3" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="form-control mb-3" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={8} required />
        <input className="form-control mb-3" type="password" placeholder="Confirm password" value={form.password_confirmation} onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })} minLength={8} required />
        <button className="btn w-100 text-white" style={{ background: '#4b1f8e' }} disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
        <p className="text-center mt-3 mb-0">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  )
}
