import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from './product-card';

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

interface ProductGridProps {
  title: string;
  seeAllText?: string;
  products: Product[];
  onProductClick?: (product: Product) => void;
  onLike?: (productId: string) => void;
  onSeeAllClick?: () => void;
  columns?: 1 | 2;
}

export const ProductGrid = ({
  title,
  seeAllText = "See All",
  products,
  onProductClick,
  onLike,
  onSeeAllClick,
  columns = 2
}: ProductGridProps) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onSeeAllClick}
          className="text-gray-500 hover:text-gray-700 p-0 h-auto"
        >
          {seeAllText}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
      
      <div className={`grid gap-4 ${columns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onLike={onLike}
            onProductClick={onProductClick}
          />
        ))}
      </div>
    </div>
  );
};
