import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/register', form);
            login(res.data);
            toast.success('Registration successful!');
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed!');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Join BlogSphere</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" placeholder="Full Name"
                        className="w-full border p-3 rounded-lg"
                        onChange={e => setForm({ ...form, name: e.target.value })} />
                    <input type="email" placeholder="Email"
                        className="w-full border p-3 rounded-lg"
                        onChange={e => setForm({ ...form, email: e.target.value })} />
                    <input type="password" placeholder="Password"
                        className="w-full border p-3 rounded-lg"
                        onChange={e => setForm({ ...form, password: e.target.value })} />
                    <button type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                        Register
                    </button>
                </form>
                <p className="text-center mt-4 text-gray-600">
                    Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;