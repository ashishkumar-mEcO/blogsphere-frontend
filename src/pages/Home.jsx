import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [likes, setLikes] = useState({});
    const { user } = useAuth();

    useEffect(() => {
        API.get('/posts')
            .then(res => {
                setPosts(res.data);
                res.data.forEach(post => {
                    API.get(`/likes/${post.id}`)
                        .then(r => setLikes(prev => ({
                            ...prev,
                            [post.id]: r.data
                        })));
                });
            })
            .catch(err => console.log(err));
    }, []);

    const handleDelete = async (id) => {
        try {
            await API.delete(`/posts/${id}`);
            setPosts(posts.filter(post => post.id !== id));
            toast.success('Post deleted!');
        } catch {
            toast.error('Failed to delete post!');
        }
    };

    const handleLike = async (postId) => {
        if (!user) {
            toast.error('Login to like posts!');
            return;
        }
        try {
            const res = await API.post(`/likes/${postId}`);
            setLikes({ ...likes, [postId]: res.data });
        } catch {
            toast.error('Failed to like post!');
        }
    };

    return (
        <div>
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Latest Posts</h1>
                <div className="space-y-6">
                    {posts.map(post => (
                        <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
                            {post.thumbnailUrl && (
                                <img src={post.thumbnailUrl} alt={post.title}
                                    className="w-full h-48 object-cover rounded-lg mb-4" />
                            )}
                            <h2 className="text-xl font-bold text-gray-800">{post.title}</h2>
                            <p className="text-gray-600 mt-2">{post.content.substring(0, 150)}...</p>
                            <div className="flex justify-between items-center mt-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-gray-500">By {post.author?.name}</span>
                                    <button
                                        onClick={() => handleLike(post.id)}
                                        className={`text-sm flex items-center gap-1 ${
                                            likes[post.id]?.liked ? 'text-red-500' : 'text-gray-400'
                                        }`}>
                                        ❤️ {likes[post.id]?.count || 0}
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <Link to={`/post/${post.id}`}
                                        className="text-blue-600 hover:underline">
                                        Read More →
                                    </Link>
                                    {user?.email === post.author?.email && (
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="text-red-500 hover:underline">
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;