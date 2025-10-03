import { useState } from 'react';
import { User, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ModernHeader } from '@/components/ui/modern-header';
import { HeroBanner } from '@/components/ui/hero-banner';
import { BrandSection } from '@/components/ui/category-section';
import { ProductGrid } from '@/components/ui/product-grid';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  isLiked: boolean;
  category?: string;
  isViral?: boolean;
  discount?: string;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Oversized Fit Printed Miami T-Shirt',
    brand: 'H&M',
    price: 295.00,
    originalPrice: 550.00,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    rating: 4.9,
    reviewCount: 136,
    isLiked: false,
    isViral: true,
    discount: '20% OFF'
  },
  {
    id: '2',
    name: 'Printed NASA Sweatshirt',
    brand: 'H&M',
    price: 314.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
    rating: 4.8,
    reviewCount: 178,
    isLiked: true,
    isViral: false
  },
  {
    id: '3',
    name: 'Viral Glow Serum',
    brand: 'BeautyViral',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    rating: 4.7,
    reviewCount: 3421,
    isLiked: false,
    isViral: true,
    discount: '30% OFF'
  },
  {
    id: '4',
    name: 'Trending Sneakers',
    brand: 'StreetVibe',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
    rating: 4.6,
    reviewCount: 1832,
    isLiked: true,
    isViral: false
  }
];

const brands = [
  {
    id: '1',
    name: 'Nike',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200',
    label: 'Nike',
    isViral: true,
    productCount: 124
  },
  {
    id: '2',
    name: 'Adidas',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200',
    label: 'Adidas',
    isViral: false,
    productCount: 89
  },
  {
    id: '3',
    name: 'Supreme',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200',
    label: 'Supreme',
    isViral: true,
    productCount: 67
  },
  {
    id: '4',
    name: 'Off-White',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200',
    label: 'Off-White',
    isViral: true,
    productCount: 45
  },
  {
    id: '5',
    name: 'Gucci',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200',
    label: 'Gucci',
    isViral: false,
    productCount: 78
  },
  {
    id: '6',
    name: 'Louis Vuitton',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200',
    label: 'LV',
    isViral: true,
    productCount: 56
  }
];

export const LandingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState(mockProducts);

  const toggleLike = (productId: string) => {
    setProducts(products.map(product => 
      product.id === productId 
        ? { ...product, isLiked: !product.isLiked }
        : product
    ));
  };

  const handleGetStarted = () => {
    navigate('/auth');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Filter products based on search query
    if (query.trim()) {
      const filtered = mockProducts.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.brand.toLowerCase().includes(query.toLowerCase())
      );
      setProducts(filtered);
    } else {
      setProducts(mockProducts);
    }
  };

  const handleProductClick = (product: Product) => {
    // Handle product click - could navigate to product detail
    console.log('Product clicked:', product);
  };

  const handleBrandClick = (brand: any) => {
    // Handle brand click
    console.log('Brand clicked:', brand);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-100/20 via-transparent to-pink-100/20 pointer-events-none"></div>
      <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-y-48 translate-x-48 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-orange-200/30 to-yellow-200/30 rounded-full translate-y-40 -translate-x-40 pointer-events-none"></div>
      
      {/* Modern Header */}
      <ModernHeader
        title="VyroHub"
        subtitle="Discover viral trends and brands"
        cartCount={3}
        onSearch={handleSearch}
        onCartClick={handleGetStarted}
        onMenuClick={handleGetStarted}
      />

      <div className="relative z-10 px-4 py-6">
        {/* Hero Banner */}
        <HeroBanner
          title="NEW COLLECTIONS"
          subtitle="Discover the latest trends"
          discount="20%"
          discountText="OFF"
          buttonText="SHOP NOW"
          buttonVariant="default"
          onButtonClick={handleGetStarted}
          className="mb-6"
        />

        {/* Shop Vyro - Brands */}
        <BrandSection
          title="Shop Vyro"
          brands={brands}
          onBrandClick={handleBrandClick}
          onSeeAllClick={() => console.log('See all brands')}
        />

        {/* Curated For You Section */}
        <ProductGrid
          title="Curated For You"
          products={products.slice(0, 2)}
          onProductClick={handleProductClick}
          onLike={toggleLike}
          onSeeAllClick={() => console.log('See all curated')}
        />

        {/* Trending Products */}
        <ProductGrid
          title="Trending Products"
          products={products}
          onProductClick={handleProductClick}
          onLike={toggleLike}
          onSeeAllClick={() => console.log('See all trending')}
        />

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-8 mt-8 shadow-xl border border-white/50">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Ready to Join VyroHub?
            </h3>
            <p className="text-gray-600 mb-6 text-lg font-medium">
              Discover viral products or start selling your brand
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                variant="outline" 
                onClick={handleGetStarted}
                className="flex-1 max-w-40 h-12 rounded-xl border-2 border-purple-200 text-purple-700 hover:bg-purple-50 font-semibold transition-all duration-200"
              >
                <User className="w-5 h-5 mr-2" />
                Shop Now
              </Button>
              <Button 
                variant="default" 
                onClick={handleGetStarted}
                className="flex-1 max-w-40 h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <Store className="w-5 h-5 mr-2" />
                Start Selling
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
