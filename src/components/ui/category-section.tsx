import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Brand {
  id: string;
  name: string;
  image: string;
  label: string;
  isViral?: boolean;
  productCount?: number;
}

interface BrandSectionProps {
  title: string;
  seeAllText?: string;
  brands: Brand[];
  onBrandClick?: (brand: Brand) => void;
  onSeeAllClick?: () => void;
}

export const BrandSection = ({
  title,
  seeAllText = "See All",
  brands,
  onBrandClick,
  onSeeAllClick
}: BrandSectionProps) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onSeeAllClick}
          className="text-purple-600 hover:text-purple-700 p-0 h-auto font-semibold"
        >
          {seeAllText}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
      
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {brands.map((brand) => (
          <div 
            key={brand.id}
            className="flex flex-col items-center cursor-pointer group flex-shrink-0"
            onClick={() => onBrandClick?.(brand)}
          >
            <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl">
              <img 
                src={brand.image} 
                alt={brand.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Viral Badge */}
              {brand.isViral && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">🔥</span>
                </div>
              )}
            </div>
            <div className="text-center mt-3">
              <span className="text-sm text-gray-700 font-medium group-hover:text-purple-600 transition-colors block">
                {brand.label}
              </span>
              {brand.productCount && (
                <span className="text-xs text-gray-500 mt-1 block">
                  {brand.productCount} products
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
