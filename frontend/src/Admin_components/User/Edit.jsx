import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { adminGetUserApi, adminUpdateUserApi } from '../../services/apiClient'

function Edit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', password: '', role: 'user' })
  const [error, setError] = useState('')

  useEffect(() => {
    adminGetUserApi(id)
      .then(({ data }) => {
        const user = data.data
        setForm({ name: user.name || '', email: user.email || '', phone: user.phone || '', address: user.address || '', password: '', role: user.role || 'user' })
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not load user.'))
  }, [id])

  const submit = async (event) => {
    event.preventDefault()
    setError('')

    const payload = { ...form }
    if (!payload.password) delete payload.password

    try {
      await adminUpdateUserApi(id, payload)
      navigate('/admin/index')
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed.')
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', background: '#f1f1f1', padding: '30px', borderRadius: '15px' }}>
      <h2 className="text-center mb-4" style={{ color: '#4b1f8e' }}>Edit User</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit} className="d-flex flex-column gap-3">
        <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" required />
        <input className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" required />
        <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
        <input className="form-control" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" />
        <input className="form-control" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="New password (optional)" />
        <select className="form-control" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="user">User</option><option value="admin">Admin</option></select>
        <button type="submit" className="btn text-white" style={{ background: '#4b1f8e' }}>
          Update User
        </button>
      </form>
    </div>
  )
}

export default Edit
