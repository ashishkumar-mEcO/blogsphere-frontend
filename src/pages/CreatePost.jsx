import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import API from '../api/axios';

const CreatePost = () => {
    const [form, setForm] = useState({ title: '', content: '' });
    const [image, setImage] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/posts', form);
            if (image) {
                const formData = new FormData();
                formData.append('file', image);
                await API.post(`/posts/${res.data.id}/thumbnail`, formData);
            }
            toast.success('Post created!');
            navigate('/');
        } catch {
            toast.error('Failed to create post!');
        }
    };

    return (
        <div>
            <Navbar />
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Write a Post</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" placeholder="Title"
                        className="w-full border p-3 rounded-lg"
                        onChange={e => setForm({ ...form, title: e.target.value })} />
                    <textarea placeholder="Write your content here..."
                        rows="10"
                        className="w-full border p-3 rounded-lg"
                        onChange={e => setForm({ ...form, content: e.target.value })} />
                    <input type="file" accept="image/*"
                        className="w-full border p-3 rounded-lg"
                        onChange={e => setImage(e.target.files[0])} />
                    <button type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                        Publish Post
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreatePost;