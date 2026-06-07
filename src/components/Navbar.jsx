import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully!');
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-blue-600">
                BlogSphere
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-4">
                <Link to="/" className="text-gray-600 hover:text-blue-600">
                    Home
                </Link>

                {user ? (
                    <>
                        <Link to="/create-post"
                            className="text-gray-600 hover:text-blue-600">
                            Write
                        </Link>
                        <Link to="/profile"
                            className="text-gray-600 hover:text-blue-600">
                            Profile
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login"
                            className="text-gray-600 hover:text-blue-600">
                            Login
                        </Link>
                        <Link to="/register"
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;