import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import OIP from '../assets/OIP.png'
import { enrollCourseApi, getCourseImageUrl, getCoursesApi } from '../services/apiClient'

function UCourses() {
  const { pathname } = useLocation()
  const routeBase = pathname.startsWith('/user') ? '/user' : ''
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getCoursesApi()
      .then(({ data }) => setCourses(data.data || []))
      .catch(() => setError('Could not load courses.'))
      .finally(() => setLoading(false))
  }, [])

  const enroll = async (courseId) => {
    try {
      await enrollCourseApi(courseId)
      window.alert('Enrolled successfully.')
    } catch (err) {
      window.alert(err.response?.data?.message || 'Enrollment failed.')
    }
  }

  return (
    <>
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2 className="titlecourse" style={{ color: '#441654', fontWeight: 'bold', marginBottom: '1.5rem' }}>Courses we Provide</h2>
      </div>
      {loading && <p className="text-center">Loading courses...</p>}
      {error && <p className="text-center text-danger">{error}</p>}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px', padding: '40px' }}>
        {courses.map((course) => (
          <div key={course.id} className="card" style={{ width: '100%', maxWidth: '260px', border: '1px solid #ccc', borderRadius: '10px' }}>
            <img src={getCourseImageUrl(course.image) || OIP} className="card-img-top" alt={course.title} />
            <div className="card-body" style={{ padding: '15px' }}>
              <h5 className="card-title">{course.title}</h5>
              <p className="card-text">{course.description}</p>
              <p><strong>{course.price} EGP</strong></p>
              <Link to={routeBase ? `${routeBase}/ucoursesinfo/${course.id}` : `/coursesinfo/${course.id}`} className="btn me-2" style={{ backgroundColor: '#4b1f8e', color: 'white' }}>See Course</Link>
              <button className="btn btn-outline-primary" onClick={() => enroll(course.id)}>Enroll</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default UCourses
