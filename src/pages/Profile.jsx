import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const Profile = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        API.get('/posts/my-posts').then(res => setPosts(res.data));
    }, []);

    return (
        <div>
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">{user?.name}</h1>
                    <p className="text-gray-500">{user?.email}</p>
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm mt-2 inline-block">
                        {user?.role}
                    </span>
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">My Posts</h2>
                <div className="space-y-4">
                    {posts.map(post => (
                        <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
                            <h3 className="text-lg font-bold text-gray-800">{post.title}</h3>
                            <p className="text-gray-600 mt-2">{post.content.substring(0, 100)}...</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Profile;