import { useState } from 'react';
import { Plus, Package, TrendingUp, DollarSign, Eye, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

interface SellerProduct {
  id: string;
  name: string;
  price: number;
  stock: number;
  views: number;
  sales: number;
  image: string;
  status: 'active' | 'draft' | 'sold_out';
}

const mockSellerProducts: SellerProduct[] = [
  {
    id: '1',
    name: 'Premium Wireless Earbuds',
    price: 89.99,
    stock: 45,
    views: 1240,
    sales: 23,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
    status: 'active'
  },
  {
    id: '2', 
    name: 'Luxury Watch Collection',
    price: 299.99,
    stock: 0,
    views: 892,
    sales: 7,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    status: 'sold_out'
  },
  {
    id: '3',
    name: 'Minimalist Backpack',
    price: 79.99,
    stock: 12,
    views: 567,
    sales: 15,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    status: 'active'
  }
];

export const SellerDashboard = () => {
  const { user } = useAuth();
  const [products] = useState(mockSellerProducts);

  const getStatusColor = (status: SellerProduct['status']) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'draft': return 'bg-muted text-muted-foreground';
      case 'sold_out': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const totalRevenue = products.reduce((sum, product) => sum + (product.price * product.sales), 0);
  const totalProducts = products.length;
  const totalSales = products.reduce((sum, product) => sum + product.sales, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-hero text-white p-6 rounded-b-3xl shadow-glow">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Seller Dashboard</h1>
            <p className="text-white/80">Welcome back, {user?.name}!</p>
          </div>
          <Button variant="floating" size="icon">
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 text-center">
            <DollarSign className="h-6 w-6 mx-auto mb-2" />
            <div className="text-xl font-bold">${totalRevenue.toFixed(0)}</div>
            <div className="text-xs text-white/80">Revenue</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 text-center">
            <Package className="h-6 w-6 mx-auto mb-2" />
            <div className="text-xl font-bold">{totalProducts}</div>
            <div className="text-xs text-white/80">Products</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 text-center">
            <TrendingUp className="h-6 w-6 mx-auto mb-2" />
            <div className="text-xl font-bold">{totalSales}</div>
            <div className="text-xs text-white/80">Orders</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-2 gap-4">
          <Button variant="viral" className="h-14 flex-col">
            <Plus className="h-5 w-5 mb-1" />
            Add Product
          </Button>
          <Button variant="outline" className="h-14 flex-col">
            <TrendingUp className="h-5 w-5 mb-1" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Products List */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Your Products</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>

        <div className="space-y-4">
          {products.map((product) => (
            <Card key={product.id} className="p-4 border-0 shadow-card">
              <div className="flex gap-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium truncate pr-2">{product.name}</h3>
                    <Badge className={getStatusColor(product.status)}>
                      {product.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground mb-3">
                    <div>
                      <div className="font-medium text-foreground">${product.price}</div>
                      <div>Price</div>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{product.stock}</div>
                      <div>Stock</div>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{product.sales}</div>
                      <div>Sold</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      {product.views}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium">New order received</div>
              <div className="text-sm text-muted-foreground">Premium Wireless Earbuds - $89.99</div>
            </div>
            <div className="text-xs text-muted-foreground">2m ago</div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium">Product viewed</div>
              <div className="text-sm text-muted-foreground">Luxury Watch Collection - 15 views</div>
            </div>
            <div className="text-xs text-muted-foreground">1h ago</div>
          </div>
        </div>
      </div>
    </div>
  );
};