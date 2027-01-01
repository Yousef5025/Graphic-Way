import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  adminCreateLessonApi,
  adminDeleteLessonApi,
  adminGetLessonsApi,
  getLessonApi,
} from '../../services/apiClient'

function Lesson() {
  const { courseId, lessonId } = useParams()
  const videoRef = useRef(null)
  const [lessons, setLessons] = useState([])
  const [currentLesson, setCurrentLesson] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', video_url: '', time: '' })
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    const { data } = await adminGetLessonsApi(courseId)
    setLessons(data.data || [])

    if (lessonId) {
      const result = await getLessonApi(courseId, lessonId)
      setCurrentLesson(result.data.data)
    } else if (data.data?.length) {
      setCurrentLesson(data.data[0])
    }
  }, [courseId, lessonId])

  useEffect(() => { load().catch((err) => setError(err.response?.data?.message || 'Could not load lessons.')) }, [load])

  const createLesson = async (event) => {
    event.preventDefault()
    setError('')
    try {
      await adminCreateLessonApi(courseId, form)
      setForm({ title: '', description: '', video_url: '', time: '' })
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create lesson.')
    }
  }

  const deleteLesson = async (id) => {
    if (!window.confirm('Delete this lesson?')) return
    await adminDeleteLessonApi(courseId, id)
    await load()
  }

  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center', alignItems: 'flex-start', padding: '40px' }}>
      <div style={{ flex: '1 1 400px', maxWidth: '900px' }}>
        {currentLesson?.video_url && <video ref={videoRef} src={currentLesson.video_url} width="100%" controls style={{ borderRadius: '12px' }} />}
        <h2 style={{ color: '#4a206a', marginTop: '1rem' }}>{currentLesson?.title || 'No lesson selected'}</h2>
        <p style={{ color: '#555', lineHeight: '1.7' }}>{currentLesson?.description}</p>

        <form onSubmit={createLesson} className="card p-3 mt-4">
          <h4 style={{ color: '#4a206a' }}>Add Lesson</h4>
          {error && <div className="alert alert-danger">{error}</div>}
          <input className="form-control mb-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="form-control mb-2" type="url" placeholder="Video URL" value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} required />
          <input className="form-control mb-2" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} step="1" />
          <textarea className="form-control mb-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="btn text-white" style={{ backgroundColor: '#4b1f8e' }}>Create Lesson</button>
        </form>
      </div>

      <div style={{ flex: '1 1 300px', maxWidth: '500px', border: '1px solid #ccc', borderRadius: '10px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        {lessons.map((lesson) => (
          <div key={lesson.id} className="d-flex align-items-center justify-content-between mb-2">
            <Link to={`/admin/lesson/${courseId}/${lesson.id}`} style={{ color: '#4b1f8e', textDecoration: 'none' }}>{lesson.title}</Link>
            <button className="btn btn-sm btn-outline-danger" onClick={() => deleteLesson(lesson.id)}>Delete</button>
          </div>
        ))}
        {lessons.length === 0 && <p>No lessons available.</p>}
      </div>
    </section>
  )
}

export default Lesson
