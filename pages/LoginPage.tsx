
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import { USERS } from '../constants';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email)) {
      navigate('/');
    } else {
      setError('Invalid email. Please use one of the emails below.');
    }
  };

  return (
    <div className="flex items-center justify-center py-12">
      <GlassCard className="w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Welcome to Malaisha</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500"
              placeholder="you@example.com"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <GradientButton type="submit">
            Log In
          </GradientButton>
        </form>
         <div className="mt-6 text-sm">
            <p className="font-semibold text-center mb-2">For demo purposes, use one of these emails:</p>
            <ul className="list-disc list-inside bg-gray-100 p-3 rounded-md">
                {USERS.map(u => <li key={u.id}><b>{u.role}:</b> {u.email}</li>)}
            </ul>
        </div>
      </GlassCard>
    </div>
  );
};

export default LoginPage;
