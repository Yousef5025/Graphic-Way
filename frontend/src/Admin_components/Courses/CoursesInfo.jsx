import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import OIP from '../../assets/OIP.png'
import { adminGetLessonsApi, getCourseApi, getCourseImageUrl } from '../../services/apiClient'

function CoursesInfo() {
    const { id } = useParams()
    const [course, setCourse] = useState(null)
    const [lessons, setLessons] = useState([])
    const [showLessons, setShowLessons] = useState(false)

    useEffect(() => {
        Promise.all([getCourseApi(id), adminGetLessonsApi(id)])
            .then(([courseResult, lessonsResult]) => {
                setCourse(courseResult.data.data)
                setLessons(lessonsResult.data.data || [])
            })
    }, [id])

    if (!course) return <p className="text-center p-5">Loading course...</p>

    return (
        <>
            <section style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', padding: '40px', gap: '30px' }}>
                <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
                    <img src={getCourseImageUrl(course.image) || OIP} alt="course" style={{ width: '100%', maxWidth: '600px', borderRadius: '12px' }} />
                </div>
                <div style={{ flex: '1 1 300px' }}>
                    <Link to={`/admin/editcourse/${course.id}`} className="btn mb-3" style={{ backgroundColor: '#4b1f8e', color: 'white' }}>
                        Edit Course
                    </Link>
                    <h2 style={{ color: '#441654', marginBottom: '1rem' }}>{course.title}</h2>
                    <h4 style={{ color: '#736694', marginBottom: '1rem' }}>Course Price: {course.price} EGP</h4>
                    <p style={{ color: '#675a88', lineHeight: '1.6' }}>{course.description}</p>
                </div>
            </section>
            <section style={{ textAlign: 'center', marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#65234b' }}>Course Lessons</h3>
                <Link to={`/admin/lesson/${course.id}`} className="btn text-white mb-3" style={{ backgroundColor: '#4b1f8e' }}>
                    Manage Lessons
                </Link>
                <button className="button ms-2" onClick={() => setShowLessons(!showLessons)} style={{ backgroundColor: '#4b1f8e', color: 'white', padding: '10px 16px', border: 'none', borderRadius: '10px' }}>
                    {showLessons ? 'Hide Lessons' : 'Show Lessons'}
                </button>
                {showLessons && (
                    <div style={{ marginTop: '20px', maxWidth: '700px', margin: '20px auto', border: '1px solid #ccc', borderRadius: '10px', padding: '20px', backgroundColor: '#f9f9f9', textAlign: 'left' }}>
                        {lessons.map((lesson) => (
                            <p key={lesson.id} style={{ margin: '10px 0', fontSize: '20px' }}>
                                <Link to={`/admin/lesson/${course.id}/${lesson.id}`} style={{ color: '#4b1f8e', textDecoration: 'none' }}>{lesson.title}</Link>
                            </p>
                        ))}
                        {lessons.length === 0 && <p>No lessons available yet.</p>}
                    </div>
                )}
            </section>
        </>
    )
}

export default CoursesInfo
