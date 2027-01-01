import React, { useEffect, useState } from 'react'
import { healthApi, adminGetCoursesApi, adminGetUsersApi } from '../services/apiClient'

function Dashboard() {
  const [stats, setStats] = useState({ courses: 0, users: 0, health: 'Checking...' })

  useEffect(() => {
    Promise.all([adminGetCoursesApi(), adminGetUsersApi(), healthApi()])
      .then(([courses, users, health]) => {
        setStats({
          courses: courses.data.meta?.total || 0,
          users: users.data.meta?.total || 0,
          health: health.data.status,
        })
      })
      .catch(() => setStats((current) => ({ ...current, health: 'unhealthy' })))
  }, [])

  const card = (title, value) => (
    <div className="card text-center p-4 shadow-sm" style={{ minWidth: '220px' }}>
      <h5 style={{ color: '#736694' }}>{title}</h5>
      <h2 style={{ color: '#4b1f8e' }}>{value}</h2>
    </div>
  )

  return (
    <div className="p-5">
      <h2 className="text-center mb-4" style={{ color: '#441654' }}>Admin Dashboard</h2>
      <div className="d-flex justify-content-center gap-4 flex-wrap">
        {card('Courses', stats.courses)}
        {card('Users', stats.users)}
        {card('API Health', stats.health)}
      </div>
    </div>
  )
}

export default Dashboard
