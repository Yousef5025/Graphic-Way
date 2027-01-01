import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminCreateUserApi } from '../../services/apiClient'

function Create() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '', role: 'user' })
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      await adminCreateUserApi(form)
      navigate('/admin/index')
    } catch (err) {
      setError(err.response?.data?.message || 'User creation failed.')
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', background: '#f1f1f1', padding: '30px', borderRadius: '15px' }}>
      <h2 className="text-center mb-4" style={{ color: '#4b1f8e' }}>Create User</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit} className="d-flex flex-column gap-3">
        <input className="form-control" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" required />
        <input className="form-control" type="email" name="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" required />
        <input className="form-control" type="password" name="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" minLength={8} required />
        <input className="form-control" name="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
        <input className="form-control" name="address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" />
        <select className="form-control" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="user">User</option><option value="admin">Admin</option></select>
        <button type="submit" className="btn text-white" style={{ background: '#4b1f8e' }}>Create User</button>
      </form>
    </div>
  )
}

export default Create
