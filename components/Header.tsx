
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/30 backdrop-blur-lg shadow-md">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-black">
          Malaisha
        </Link>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link to="/" className="text-gray-700 hover:text-purple-600">Home</Link>
              <Link to={`/profile/${user.id}`} className="text-gray-700 hover:text-purple-600">My Profile</Link>
              {user.role === UserRole.ADMIN && (
                <Link to="/admin" className="text-gray-700 hover:text-purple-600">Admin</Link>
              )}
              <button onClick={handleLogout} className="bg-gradient-to-r from-purple-500 to-black text-white px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition-opacity">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-gradient-to-r from-purple-500 to-black text-white px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition-opacity">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
