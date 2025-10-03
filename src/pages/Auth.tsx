import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthFlow } from '@/components/AuthFlow';
import { useAuth } from '@/contexts/AuthContext';

const Auth = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to home if already authenticated
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <AuthFlow />
    </div>
  );
};

export default Auth;