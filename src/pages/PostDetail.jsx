import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const PostDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [comment, setComment] = useState('');

    useEffect(() => {
        API.get(`/posts/${id}`).then(res => setPost(res.data));
        API.get(`/comments/post/${id}`).then(res => setComments(res.data));
    }, [id]);

    const handleComment = async () => {
        try {
            const res = await API.post(`/comments/${id}`, { content: comment });
            setComments([...comments, res.data]);
            setComment('');
            toast.success('Comment added!');
        } catch {
            toast.error('Login to comment!');
        }
    };

    if (!post) return <div className="text-center mt-20">Loading...</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-3xl mx-auto px-4 py-8">
                {post.thumbnailUrl && (
                    <img src={post.thumbnailUrl} alt={post.title}
                        className="w-full h-64 object-cover rounded-xl mb-6" />
                )}
                <h1 className="text-3xl font-bold text-gray-800">{post.title}</h1>
                <p className="text-gray-500 mt-2">By {post.author?.name}</p>
                <p className="text-gray-700 mt-6 leading-relaxed">{post.content}</p>

                {/* Comments */}
                <div className="mt-10">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Comments</h3>
                    {user && (
                        <div className="flex gap-2 mb-6">
                            <input value={comment}
                                onChange={e => setComment(e.target.value)}
                                placeholder="Write a comment..."
                                className="flex-1 border p-3 rounded-lg" />
                            <button onClick={handleComment}
                                className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700">
                                Post
                            </button>
                        </div>
                    )}
                    {comments.map(c => (
                        <div key={c.id} className="bg-gray-50 p-4 rounded-lg mb-3">
                            <p className="text-gray-800">{c.content}</p>
                            <p className="text-sm text-gray-500 mt-1">By {c.user?.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PostDetail;