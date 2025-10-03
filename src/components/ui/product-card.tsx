import { Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  isLiked?: boolean;
  isViral?: boolean;
  discount?: string;
}

interface ProductCardProps {
  product: Product;
  onLike?: (productId: string) => void;
  onProductClick?: (product: Product) => void;
  className?: string;
}

export const ProductCard = ({
  product,
  onLike,
  onProductClick,
  className = ''
}: ProductCardProps) => {
  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLike?.(product.id);
  };

  const handleProductClick = () => {
    onProductClick?.(product);
  };

  return (
    <div 
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-purple-200 ${className}`}
      onClick={handleProductClick}
    >
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Like Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 backdrop-blur-sm"
          onClick={handleLike}
        >
          <Heart 
            className={`w-4 h-4 transition-all duration-200 ${
              product.isLiked 
                ? 'fill-red-500 text-red-500 scale-110' 
                : 'text-gray-600 group-hover:text-red-400'
            }`} 
          />
        </Button>

        {/* Viral Badge */}
        {product.isViral && (
          <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            🔥 Viral
          </Badge>
        )}

        {/* Discount Badge */}
        {product.discount && (
          <Badge className="absolute bottom-3 left-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            {product.discount}
          </Badge>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
          <span className="text-sm text-gray-500">({product.reviewCount})</span>
        </div>
        
        <h3 className="font-semibold text-base text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-700 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-500 mb-3 font-medium">{product.brand}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="font-bold text-lg text-gray-900">
              ${product.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
