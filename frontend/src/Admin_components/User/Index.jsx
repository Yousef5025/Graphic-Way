import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminDeleteUserApi, adminGetUsersApi } from '../../services/apiClient'

function Index() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')

  const load = () => {
    adminGetUsersApi()
      .then(({ data }) => setUsers(data.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Could not load users.'))
  }

  useEffect(load, [])

  const removeUser = async (userId) => {
    if (!window.confirm('Delete this user?')) return
    try {
      await adminDeleteUserApi(userId)
      load()
    } catch (err) {
      window.alert(err.response?.data?.message || 'Delete failed.')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fff', padding: '40px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
      <div style={{ width: '100%', maxWidth: '900px', backgroundColor: '#ffffffcc', borderRadius: '12px', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h2 style={{ color: '#4b1f8e', marginBottom: '20px' }}>
            Users List
          </h2>
          <Link to="/admin/create" className="btn text-white" style={{ backgroundColor: '#4b1f8e' }}>
            Create User
          </Link>
        </div>
        {error && <p className="text-danger text-center">{error}</p>}
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#4b1f8e', color: '#fff' }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={tdStyle}>{user.id}</td>
                <td style={tdStyle}>
                  <Link to={`/admin/userinfo?id=${user.id}`} style={{ textDecoration: 'none', color: '#4b1f8e' }}>
                    {user.name}
                  </Link>
                </td>
                <td style={tdStyle}>{user.email}</td>
                <td style={tdStyle}>{user.phone || '-'}</td>
                <td style={tdStyle}>
                  <Link to={`/admin/edit/${user.id}`} className="btn btn-sm text-white me-2" style={{ backgroundColor: '#4b1f8e' }}>
                    Edit
                  </Link>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeUser(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const thStyle = {
  padding: '12px',
  textAlign: 'left',
};

const tdStyle = {
  padding: '12px',
  textAlign: 'left',
  color: '#333',
};

export default Index
