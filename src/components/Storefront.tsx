import { useState } from 'react';
import { Search, Filter, Star, Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  isLiked: boolean;
  category: string;
  isViralTrend?: boolean;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Viral Glow Serum',
    brand: 'BeautyViral',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    rating: 4.8,
    reviews: 2435,
    isLiked: false,
    category: 'Beauty',
    isViralTrend: true
  },
  {
    id: '2',
    name: 'Trending Sneakers',
    brand: 'StreetVibe',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
    rating: 4.6,
    reviews: 1832,
    isLiked: true,
    category: 'Fashion'
  },
  {
    id: '3',
    name: 'Viral Phone Case',
    brand: 'TechTrend',
    price: 24.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400',
    rating: 4.7,
    reviews: 967,
    isLiked: false,
    category: 'Tech',
    isViralTrend: true
  },
  {
    id: '4',
    name: 'Comfort Hoodie',
    brand: 'CozyWear',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
    rating: 4.5,
    reviews: 743,
    isLiked: false,
    category: 'Fashion'
  }
];

export const Storefront = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState(mockProducts);

  const toggleLike = (productId: string) => {
    setProducts(prev => 
      prev.map(product => 
        product.id === productId 
          ? { ...product, isLiked: !product.isLiked }
          : product
      )
    );
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-hero text-white p-6 rounded-b-3xl shadow-glow">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">VyroHub</h1>
            <p className="text-white/80">
              {user?.type === 'seller' ? 'Manage your viral brand' : 'Discover viral trends'}
            </p>
          </div>
          {user && (
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search viral products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/90 border-0 h-12 rounded-xl"
          />
          <Button variant="floating" size="icon" className="absolute right-2 top-2">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Quick Stats for Sellers */}
      {user?.type === 'seller' && (
        <div className="px-6 py-4">
          <div className="grid grid-cols-3 gap-4">
            <Card className="p-4 text-center bg-gradient-card border-0 shadow-card">
              <div className="text-2xl font-bold text-primary">42</div>
              <div className="text-xs text-muted-foreground">Products</div>
            </Card>
            <Card className="p-4 text-center bg-gradient-card border-0 shadow-card">
              <div className="text-2xl font-bold text-viral">$2.4K</div>
              <div className="text-xs text-muted-foreground">This Month</div>
            </Card>
            <Card className="p-4 text-center bg-gradient-card border-0 shadow-card">
              <div className="text-2xl font-bold text-success">856</div>
              <div className="text-xs text-muted-foreground">Orders</div>
            </Card>
          </div>
        </div>
      )}

      {/* Trending Section */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Viral Trends 🔥</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden border-0 shadow-card hover:shadow-float transition-all duration-300">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />
                {product.isViralTrend && (
                  <Badge className="absolute top-2 left-2 bg-viral text-viral-foreground text-xs">
                    🔥 Viral
                  </Badge>
                )}
                <Button
                  variant="floating"
                  size="icon"
                  className="absolute top-2 right-2 w-8 h-8"
                  onClick={() => toggleLike(product.id)}
                >
                  <Heart 
                    className={`h-4 w-4 ${product.isLiked ? 'fill-red-500 text-red-500' : ''}`}
                  />
                </Button>
              </div>

              <div className="p-4">
                <div className="text-xs text-muted-foreground mb-1">{product.brand}</div>
                <h3 className="font-medium text-sm mb-2 line-clamp-2">{product.name}</h3>
                
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button variant="viral" size="icon" className="w-8 h-8 rounded-full">
                    <ShoppingBag className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-4">
        <h2 className="text-xl font-semibold mb-4">Shop by Category</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {['Beauty', 'Fashion', 'Tech', 'Home', 'Sports', 'Books'].map((category) => (
            <Button
              key={category}
              variant="outline"
              className="whitespace-nowrap rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};