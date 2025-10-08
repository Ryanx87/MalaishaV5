
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { USERS, SERVICES, RATINGS, TRANSACTIONS } from '../constants';
import { UserRole, Service, Transaction, PaymentStatus } from '../types';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413 0 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.5-5.613-1.44l-6.261 1.648zm18.519-12.42c-.389-.2-2.305-1.14-2.664-1.272-.359-.132-.62-.199-.882.199-.262.399-1.005 1.272-1.233 1.534-.227.262-.456.299-.844.1-.389-.2-1.639-.602-3.123-1.922-1.152-1.036-1.92-2.308-2.149-2.709-.227-.399-.011-.611.188-.809.18-.18.399-.456.599-.684.2-.227.266-.399.399-.661.133-.262.067-.499-.033-.661-.1-.162-.882-2.122-1.21-2.909-.328-.787-.661-.676-.902-.691-.24-.014-.502-.014-.764-.014-.262 0-.687.066-1.046.331-.359.264-1.365 1.332-1.365 3.252 0 1.92 1.398 3.766 1.597 4.029.2.262 2.72 4.35 6.604 5.869 1.59.624 2.835.992 3.819 1.272.984.282 1.879.233 2.592-.148.79-.417 2.305-2.756 2.633-3.413.328-.656.328-1.211.232-1.344s-.359-.2-.748-.401z"/></svg>
);
const PaystackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 22c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10zm-1-8h2v-6h-2v6zm0-8h2v-2h-2v2z"/></svg>
);


const ProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user: currentUser } = useAuth();
  const profileUser = USERS.find(u => u.id === parseInt(id || '0'));
  
  // Local state to simulate payment flow
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);

  if (!profileUser) {
    return <GlassCard>User not found.</GlassCard>;
  }

  const userServices = SERVICES.filter(s => s.providerId === profileUser.id);
  const userRatings = RATINGS.filter(r => r.toUserId === profileUser.id);
  const averageRating = userRatings.reduce((acc, r) => acc + r.rating, 0) / (userRatings.length || 1);

  const handlePay = (service: Service) => {
    if (!currentUser) return;
    alert(`Simulating Paystack Escrow Payment for ${service.name} (R${service.price}). In a real app, this would open Paystack.`);
    const newTransaction: Transaction = {
        id: transactions.length + 1,
        clientId: currentUser.id,
        providerId: service.providerId,
        serviceId: service.id,
        amount: service.price,
        status: PaymentStatus.PENDING,
        date: new Date().toISOString().split('T')[0]
    };
    setTransactions(prev => [...prev, newTransaction]);
  };
  
  const handleConfirmCompletion = (transactionId: number) => {
      alert('Service completion confirmed. Funds will be released to the provider.');
      setTransactions(prev => prev.map(t => t.id === transactionId ? {...t, status: PaymentStatus.COMPLETED} : t));
  };
  
  const handleDispute = (transactionId: number) => {
      alert('Dispute raised. Admin will investigate.');
      setTransactions(prev => prev.map(t => t.id === transactionId ? {...t, status: PaymentStatus.DISPUTED} : t));
  };

  const getTransactionForService = (serviceId: number) => {
    return transactions.find(t => t.serviceId === serviceId && t.clientId === currentUser?.id);
  }

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left md:space-x-8">
          <img src={profileUser.photo} alt={profileUser.name} className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg" />
          <div className="mt-4 md:mt-0 flex-1">
            <h1 className="text-4xl font-bold">{profileUser.name}</h1>
            <p className="text-lg text-purple-800 font-semibold">{profileUser.role}</p>
            <p className="text-md text-gray-600 mt-1">{profileUser.location}</p>
            <div className="flex items-center justify-center md:justify-start mt-2">
              <StarRating rating={averageRating} />
              <span className="ml-2 text-gray-600">({userRatings.length} reviews)</span>
            </div>
            <p className="mt-4 text-gray-700">{profileUser.bio}</p>
            <a href={`https://wa.me/${profileUser.contact}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
                <GradientButton icon={<WhatsAppIcon />}>
                    Contact via WhatsApp
                </GradientButton>
            </a>
          </div>
        </div>
      </GlassCard>

      {profileUser.role === UserRole.PROVIDER && (
        <GlassCard>
          <h2 className="text-2xl font-bold mb-4">Services Offered</h2>
          <div className="space-y-4">
            {userServices.length > 0 ? userServices.map(service => {
              const transaction = getTransactionForService(service.id);
              return (
                <div key={service.id} className="p-4 bg-white/50 rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">{service.name}</h3>
                    <p>{service.description}</p>
                    <p className="font-semibold text-spearmint mt-1">R {service.price}</p>
                  </div>
                  {currentUser && currentUser.role === UserRole.CLIENT && (
                    <div className="w-1/4">
                       {!transaction && (
                         <GradientButton onClick={() => handlePay(service)} icon={<PaystackIcon />}>
                            Pay via Escrow
                         </GradientButton>
                       )}
                       {transaction && (
                         <div>
                            <p className="text-sm font-semibold mb-2 text-center">{transaction.status}</p>
                            {transaction.status === PaymentStatus.PENDING && (
                                <div className="space-y-2">
                                <button onClick={() => handleConfirmCompletion(transaction.id)} className="w-full bg-green-500 text-white text-sm py-1 rounded">Confirm Completion</button>
                                <button onClick={() => handleDispute(transaction.id)} className="w-full bg-red-500 text-white text-sm py-1 rounded">Dispute</button>
                                </div>
                            )}
                         </div>
                       )}
                    </div>
                  )}
                </div>
              )
            }) : <p>No services listed yet.</p>}
          </div>
        </GlassCard>
      )}

      <GlassCard>
        <h2 className="text-2xl font-bold mb-4">Reviews</h2>
        <div className="space-y-4">
          {userRatings.length > 0 ? userRatings.map(rating => {
            const reviewer = USERS.find(u => u.id === rating.fromUserId);
            return (
              <div key={rating.id} className="p-4 bg-white/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img src={reviewer?.photo} alt={reviewer?.name} className="w-8 h-8 rounded-full" />
                    <p className="font-semibold">{reviewer?.name}</p>
                  </div>
                  <StarRating rating={rating.rating} />
                </div>
                <p className="mt-2 text-gray-700 italic">"{rating.comment}"</p>
              </div>
            );
          }) : <p>No reviews yet.</p>}
        </div>
      </GlassCard>
    </div>
  );
};

export default ProfilePage;
