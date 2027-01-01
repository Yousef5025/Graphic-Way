import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminCreateCourseApi } from '../../services/apiClient'

function CreateCourse() {
  const navigate = useNavigate()
  const [courseData, setCourseData] = useState({ title: '', price: '', description: '', time: '' })
  const [image, setImage] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setCourseData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    const payload = new FormData()
    payload.append('title', courseData.title)
    payload.append('price', courseData.price)
    payload.append('description', courseData.description)
    if (courseData.time) payload.append('time', courseData.time)
    if (image) payload.append('image', image)

    try {
      await adminCreateCourseApi(payload)
      navigate('/admin/courses')
    } catch (err) {
      setError(err.response?.data?.message || 'Course creation failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', background: '#fdfdfd', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', color: '#4b1f8e', marginBottom: '1.5rem', fontWeight: 'bold' }}>Create New Course</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label className="fw-bold mb-2 d-block">Course Image</label>
          <input type="file" accept="image/*" onChange={(event) => setImage(event.target.files[0])} className="form-control" />
          {image && <img src={URL.createObjectURL(image)} alt="Preview" style={{ marginTop: '15px', width: '100%', maxHeight: '250px', objectFit: 'cover', borderRadius: '10px' }} />}
        </div>
        <input type="text" name="title" value={courseData.title} onChange={handleChange} required placeholder="Course Title" className="form-control" />
        <input type="number" name="price" value={courseData.price} onChange={handleChange} required min="0" placeholder="Price" className="form-control" />
        <input type="time" name="time" value={courseData.time} onChange={handleChange} className="form-control" step="1" />
        <textarea name="description" value={courseData.description} onChange={handleChange} required placeholder="Course description" rows={4} className="form-control" />
        <button type="submit" className="btn text-white" style={{ background: '#4b1f8e' }} disabled={loading}>{loading ? 'Creating...' : 'Create Course'}</button>
      </form>
    </div>
  )
}

export default CreateCourse
