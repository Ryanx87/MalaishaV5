
import React from 'react';
import { USERS, SERVICES, TRANSACTIONS } from '../constants';
import { PaymentStatus } from '../types';
import GlassCard from '../components/GlassCard';

const AdminDashboardPage: React.FC = () => {
  const disputedTransactions = TRANSACTIONS.filter(t => t.status === PaymentStatus.DISPUTED);

  const getUserName = (id: number) => USERS.find(u => u.id === id)?.name || 'Unknown User';
  const getServiceName = (id: number) => SERVICES.find(s => s.id === id)?.name || 'Unknown Service';

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-black">Admin Dashboard</h1>

      <GlassCard>
        <h2 className="text-2xl font-bold mb-4">Platform Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-white/50 rounded-lg">
            <p className="text-3xl font-bold">{USERS.length}</p>
            <p className="text-gray-600">Total Users</p>
          </div>
          <div className="p-4 bg-white/50 rounded-lg">
            <p className="text-3xl font-bold">{SERVICES.length}</p>
            <p className="text-gray-600">Total Services</p>
          </div>
          <div className="p-4 bg-white/50 rounded-lg">
            <p className="text-3xl font-bold">{TRANSACTIONS.length}</p>
            <p className="text-gray-600">Total Transactions</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="text-2xl font-bold mb-4">Disputed Transactions ({disputedTransactions.length})</h2>
        {disputedTransactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white/50 rounded-lg">
              <thead className="bg-white/30">
                <tr>
                  <th className="py-2 px-4 border-b text-left">Transaction ID</th>
                  <th className="py-2 px-4 border-b text-left">Client</th>
                  <th className="py-2 px-4 border-b text-left">Provider</th>
                  <th className="py-2 px-4 border-b text-left">Service</th>
                  <th className="py-2 px-4 border-b text-left">Amount</th>
                  <th className="py-2 px-4 border-b text-left">Date</th>
                  <th className="py-2 px-4 border-b text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {disputedTransactions.map(t => (
                  <tr key={t.id} className="text-left">
                    <td className="py-2 px-4 border-b">{t.id}</td>
                    <td className="py-2 px-4 border-b">{getUserName(t.clientId)}</td>
                    <td className="py-2 px-4 border-b">{getUserName(t.providerId)}</td>
                    <td className="py-2 px-4 border-b">{getServiceName(t.serviceId)}</td>
                    <td className="py-2 px-4 border-b">R {t.amount}</td>
                    <td className="py-2 px-4 border-b">{t.date}</td>
                    <td className="py-2 px-4 border-b text-center">
                      <button className="bg-blue-500 text-white text-xs px-2 py-1 rounded hover:bg-blue-600 transition-colors">Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No disputed transactions.</p>
        )}
      </GlassCard>

       <GlassCard>
        <h2 className="text-2xl font-bold mb-4">All Users</h2>
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white/50 rounded-lg">
              <thead className="bg-white/30">
                <tr>
                  <th className="py-2 px-4 border-b text-left">ID</th>
                  <th className="py-2 px-4 border-b text-left">Name</th>
                  <th className="py-2 px-4 border-b text-left">Role</th>
                  <th className="py-2 px-4 border-b text-left">Email</th>
                  <th className="py-2 px-4 border-b text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {USERS.map(user => (
                  <tr key={user.id} className="text-left">
                    <td className="py-2 px-4 border-b">{user.id}</td>
                    <td className="py-2 px-4 border-b">{user.name}</td>
                    <td className="py-2 px-4 border-b">{user.role}</td>
                    <td className="py-2 px-4 border-b">{user.email}</td>
                    <td className="py-2 px-4 border-b text-center space-x-2">
                      <button className="text-blue-500 hover:underline text-xs">Edit</button>
                      <button className="text-red-500 hover:underline text-xs">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </GlassCard>
    </div>
  );
};

export default AdminDashboardPage;
