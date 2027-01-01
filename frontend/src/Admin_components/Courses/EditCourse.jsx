import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { adminUpdateCourseApi, getCourseApi } from '../../services/apiClient'

function EditCourse() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [courseData, setCourseData] = useState({ title: '', price: '', description: '', time: '' })
    const [image, setImage] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        getCourseApi(id)
            .then(({ data }) => {
                const course = data.data
                setCourseData({ title: course.title || '', price: course.price || '', description: course.description || '', time: course.time || '' })
            })
            .catch((err) => setError(err.response?.data?.message || 'Could not load course.'))
    }, [id])

    const handleChange = (event) => {
        const { name, value } = event.target
        setCourseData((current) => ({ ...current, [name]: value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')

        const payload = new FormData()
        payload.append('_method', 'PUT')
        payload.append('title', courseData.title)
        payload.append('price', courseData.price)
        payload.append('description', courseData.description)
        if (courseData.time) payload.append('time', courseData.time)
        if (image) payload.append('image', image)

        try {
            await adminUpdateCourseApi(id, payload)
            navigate(`/admin/coursesinfo/${id}`)
        } catch (err) {
            setError(err.response?.data?.message || 'Update failed.')
        }
    }

    return (
        <div style={{ maxWidth: '500px', margin: '40px auto', background: '#f9f9f9', padding: '30px', borderRadius: '15px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', color: '#4b1f8e', marginBottom: '1.5rem' }}>Edit Course</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <input type="file" accept="image/*" onChange={(event) => setImage(event.target.files[0])} className="form-control" />
                <input type="text" name="title" value={courseData.title} onChange={handleChange} required className="form-control" placeholder="Title" />
                <input type="number" name="price" value={courseData.price} onChange={handleChange} required min="0" className="form-control" placeholder="Price" />
                <input type="time" name="time" value={courseData.time} onChange={handleChange} className="form-control" step="1" />
                <textarea name="description" value={courseData.description} onChange={handleChange} required rows={4} className="form-control" />
                <button type="submit" style={{ backgroundColor: '#4b1f8e', color: 'white', padding: '14px', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}>Save Changes</button>
            </form>
        </div>
    )
}

export default EditCourse
