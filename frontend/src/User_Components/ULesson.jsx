import React, { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCourseLessonsApi, getLessonApi } from '../services/apiClient'

function ULesson() {
  const { courseId, lessonId } = useParams()
  const videoRef = useRef(null)
  const [lessons, setLessons] = useState([])
  const [currentLesson, setCurrentLesson] = useState(null)

  useEffect(() => {
    Promise.all([getCourseLessonsApi(courseId), getLessonApi(courseId, lessonId)])
      .then(([lessonsResult, lessonResult]) => {
        setLessons(lessonsResult.data.data || [])
        setCurrentLesson(lessonResult.data.data)
      })
  }, [courseId, lessonId])

  const togglePlay = () => {
    if (!videoRef.current) return
    videoRef.current.paused ? videoRef.current.play() : videoRef.current.pause()
  }

  if (!currentLesson) return <p className="text-center p-5">Loading lesson...</p>

  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center', alignItems: 'flex-start', padding: '40px' }}>
      <div style={{ flex: '1 1 400px', maxWidth: '900px' }}>
        {currentLesson.video_url && <video ref={videoRef} src={currentLesson.video_url} width="100%" controls style={{ borderRadius: '12px', marginBottom: '1rem' }} />}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem' }}>
          <button onClick={togglePlay} style={btnStyle}>Play / Pause</button>
          <button onClick={() => { if (videoRef.current) videoRef.current.currentTime += 5 }} style={btnStyle}>+5s</button>
          <button onClick={() => { if (videoRef.current) videoRef.current.currentTime -= 5 }} style={btnStyle}>-5s</button>
        </div>
        <h2 style={{ color: '#4a206a', marginBottom: '1rem' }}>{currentLesson.title}</h2>
        <p style={{ color: '#555', lineHeight: '1.7', fontSize: '16px' }}>{currentLesson.description}</p>
      </div>

      <div style={{ flex: '1 1 300px', maxWidth: '500px', border: '1px solid #ccc', borderRadius: '10px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        {lessons.map((lesson) => (
          <p key={lesson.id} style={{ margin: '15px 0', fontSize: '20px' }}>
            <Link to={`/user/ulesson/${courseId}/${lesson.id}`} style={{ color: '#4b1f8e', textDecoration: 'none' }}>{lesson.title}</Link>
          </p>
        ))}
      </div>
    </section>
  )
}

const btnStyle = { padding: '8px 14px', backgroundColor: '#4b1f8e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }

export default ULesson
