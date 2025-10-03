import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth, UserType } from '@/contexts/AuthContext';
import { Loader2, Store, ShoppingBag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const AuthFlow = () => {
  const { login, signup, isLoading } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [userType, setUserType] = useState<UserType>('customer');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (activeTab === 'login') {
        await login(formData.email, formData.password);
        toast({
          title: "Welcome back!",
          description: `Logged in as ${userType}`,
        });
      } else {
        const result = await signup(formData.name, formData.email, formData.password, userType);
        if (result?.message) {
          toast({
            title: "Check your email!",
            description: result.message,
          });
        } else {
          toast({
            title: "Account created!",
            description: `Welcome to VyroHub as a ${userType}`,
          });
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-6 bg-card/95 backdrop-blur-sm border-0 shadow-glow">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">VyroHub</h1>
          <p className="text-muted-foreground">The ultimate brand marketplace</p>
        </div>

        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Button
            type="button"
            variant={userType === 'customer' ? 'hero' : 'outline'}
            onClick={() => setUserType('customer')}
            className="flex flex-col h-auto py-4"
          >
            <ShoppingBag className="h-6 w-6 mb-2" />
            <span className="text-sm">Customer</span>
            <span className="text-xs opacity-80">Shop viral brands</span>
          </Button>
          
          <Button
            type="button"
            variant={userType === 'seller' ? 'hero' : 'outline'}
            onClick={() => setUserType('seller')}
            className="flex flex-col h-auto py-4"
          >
            <Store className="h-6 w-6 mb-2" />
            <span className="text-sm">Seller</span>
            <span className="text-xs opacity-80">Sell your brand</span>
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'login' | 'signup')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
            </TabsContent>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                required
              />
            </div>

            <Button 
              type="submit" 
              variant="viral" 
              className="w-full h-12"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  {activeTab === 'login' ? 'Signing in...' : 'Creating account...'}
                </>
              ) : (
                activeTab === 'login' ? 'Sign In' : 'Create Account'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {userType === 'customer' ? (
              "Discover the latest viral products and trends"
            ) : (
              "Join thousands of brands selling on VyroHub"
            )}
          </div>
        </Tabs>
      </Card>
    </div>
  );
};