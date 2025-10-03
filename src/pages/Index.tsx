import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Storefront } from '@/components/Storefront';
import { SellerDashboard } from '@/components/SellerDashboard';
import { BottomNav } from '@/components/BottomNav';
import { LandingPage } from '@/components/LandingPage';
import { useAuth } from '@/contexts/AuthContext';

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show landing page for unauthenticated users
  if (!user) {
    return <LandingPage />;
  }

  const renderContent = () => {
    if (user.type === 'seller') {
      switch (activeTab) {
        case 'home':
        case 'products':
        case 'analytics':
        case 'store':
          return <SellerDashboard />;
        default:
          return <SellerDashboard />;
      }
    } else {
      switch (activeTab) {
        case 'home':
        case 'search':
        case 'wishlist':
        case 'cart':
          return <Storefront />;
        default:
          return <Storefront />;
      }
    }
  };

  return (
    <div className="relative">
      {renderContent()}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const Index = () => {
  return <AppContent />;
};

export default Index;
