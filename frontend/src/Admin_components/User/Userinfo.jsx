import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import image from '../../assets/Profile image.jfif';
import { adminGetUserApi } from '../../services/apiClient';

function Userinfo() {
    const [params] = useSearchParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const id = params.get('id');
        if (id) adminGetUserApi(id).then(({ data }) => setUser(data.data));
    }, [params]);

    if (!user) return <p className="text-center p-5">Select a user or loading...</p>;

    return (
        <div style={{ background: 'linear-gradient(135deg, #f3f2f7, #ffffff)', padding: '40px 20px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '600px', backgroundColor: '#ffffffcc', borderRadius: '12px', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <h2 style={{ color: '#4b1f8e' }}>User Info</h2>
                <img src={user.avatar || image} alt="user" style={{ width: '100%', maxWidth: '300px', borderRadius: '10px' }} />
                <p className="text-center">{user.bio || 'No bio available.'}</p>
                <div style={{ width: '100%' }}>
                    <h4>Name: {user.name}</h4>
                    <h4>Email: {user.email}</h4>
                    <h4>Phone: {user.phone || '-'}</h4>
                    <h4>Address: {user.address || '-'}</h4>
                    <h4>Birthday: {[user.day, user.month, user.year].filter(Boolean).join('/') || '-'}</h4>
                    <h4>Role: {user.role}</h4>
                </div>
            </div>
        </div>
    );
}

export default Userinfo;
