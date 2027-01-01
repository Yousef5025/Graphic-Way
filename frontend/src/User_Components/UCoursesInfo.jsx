import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import OIP from '../assets/OIP.png'
import { getCourseApi, getCourseImageUrl, getCourseLessonsApi, enrollCourseApi, updateCourseProgressApi } from '../services/apiClient'

function UCoursesInfo() {
    const { id } = useParams()
    const [course, setCourse] = useState(null)
    const [lessons, setLessons] = useState([])
    const [showLessons, setShowLessons] = useState(false)
    const [loading, setLoading] = useState(true)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        Promise.all([getCourseApi(id), getCourseLessonsApi(id)])
            .then(([courseResult, lessonsResult]) => {
                setCourse(courseResult.data.data)
                setLessons(lessonsResult.data.data || [])
            })
            .finally(() => setLoading(false))
    }, [id])

    const enroll = async () => {
        try {
            await enrollCourseApi(id)
            window.alert('Enrolled successfully.')
        } catch (error) {
            window.alert(error.response?.data?.message || 'Enrollment failed.')
        }
    }

    const updateProgress = async (event) => {
        const newProgress = Number(event.target.value)
        setProgress(newProgress)
        try {
            await updateCourseProgressApi(course.id, newProgress)
        } catch (error) {
            window.alert(error.response?.data?.message || 'Failed to update progress.')
        }
    }

    if (loading) return <p className="text-center p-5">Loading course...</p>
    if (!course) return <p className="text-center p-5 text-danger">Course not found.</p>

    return (
        <>
            <section style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', padding: '40px', gap: '30px' }}>
                <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
                    <img src={getCourseImageUrl(course.image) || OIP} alt="course" style={{ width: '100%', maxWidth: '600px', height: 'auto', borderRadius: '12px' }} />
                </div>
                <div style={{ flex: '1 1 300px' }}>
                    <h2 style={{ color: '#441654', marginBottom: '1rem' }}>{course.title}</h2>
                    <h4 style={{ color: '#736694', marginBottom: '1rem' }}>Course Price: {course.price} EGP</h4>
                    <p style={{ color: '#675a88', lineHeight: '1.6' }}>{course.description}</p>
                    <button className="btn text-white" style={{ backgroundColor: '#4b1f8e' }} onClick={enroll}>Enroll</button>
                    <div className="mt-3">
                        <label className="fw-bold">Progress: {progress}%</label>
                        <input type="range" min="0" max="100" value={progress} onChange={updateProgress} className="form-range" />
                    </div>
                </div>
            </section>
            <section style={{ textAlign: 'center', marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#65234b' }}>Course Lessons</h3>
                <button className="button" onClick={() => setShowLessons(!showLessons)} style={{ backgroundColor: '#4b1f8e', color: 'white', padding: '10px 16px', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '20px' }}>
                    {showLessons ? 'Hide Lessons' : 'Show Lessons'}
                </button>
                {showLessons && (
                    <div style={{ marginTop: '20px', maxWidth: '700px', margin: '20px auto', border: '1px solid #ccc', borderRadius: '10px', padding: '20px', backgroundColor: '#f9f9f9', textAlign: 'left' }}>
                        {lessons.map((lesson) => (
                            <div key={lesson.id}>
                                <p style={{ margin: '10px 0', fontSize: '25px', color: '#4a206a' }}>
                                    <Link to={`/user/ulesson/${course.id}/${lesson.id}`} style={{ color: '#4b1f8e', textDecoration: 'none' }}>
                                        {lesson.title}
                                    </Link>
                                </p>
                            </div>
                        ))}
                        {lessons.length === 0 && <p>No lessons available yet.</p>}
                    </div>
                )}
            </section>
        </>
    )
}

export default UCoursesInfo
