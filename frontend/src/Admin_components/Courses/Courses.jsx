import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import OIP from '../../assets/OIP.png';
import { adminDeleteCourseApi, adminGetCoursesApi, getCourseImageUrl } from '../../services/apiClient';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    adminGetCoursesApi()
      .then(({ data }) => setCourses(data.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Could not load courses.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const removeCourse = async (courseId) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await adminDeleteCourseApi(courseId);
      load();
    } catch (err) {
      window.alert(err.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <>
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2 style={{ color: '#441654', fontWeight: 'bold', marginBottom: '1.5rem' }}>Courses we Provide</h2>
        <Link to="/admin/createcourse" className="btn" style={{ backgroundColor: '#4b1f8e', color: 'white', padding: '10px 16px' }}>
          Create Course
        </Link>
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
              <Link to={`/admin/coursesinfo/${course.id}`} className="btn me-2" style={{ backgroundColor: '#4b1f8e', color: 'white' }}>
                View
              </Link>
              <button className="btn btn-outline-danger" onClick={() => removeCourse(course.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Courses;
