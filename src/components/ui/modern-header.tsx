import { Search, ShoppingBag, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface ModernHeaderProps {
  title?: string;
  subtitle?: string;
  cartCount?: number;
  onSearch?: (query: string) => void;
  onCartClick?: () => void;
  onMenuClick?: () => void;
  showSearch?: boolean;
}

export const ModernHeader = ({
  title = "VyroHub",
  subtitle,
  cartCount = 0,
  onSearch,
  onCartClick,
  onMenuClick,
  showSearch = true
}: ModernHeaderProps) => {
  return (
    <div className="bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 py-4 shadow-sm sticky top-0 z-50">
      {/* Top Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          {title && (
            <div>
              <h1 className="text-xl font-bold text-gray-900">{title}</h1>
              {subtitle && (
                <p className="text-sm text-gray-500 font-medium">{subtitle}</p>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onCartClick}
            className="relative w-10 h-10 rounded-xl hover:bg-purple-50 transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-gray-600" />
            {cartCount > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs flex items-center justify-center shadow-lg">
                {cartCount}
              </Badge>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="w-10 h-10 rounded-xl hover:bg-purple-50 transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search viral products..."
            className="pl-12 pr-4 py-3 bg-gray-50 border-gray-200 focus:bg-white focus:border-purple-300 rounded-xl shadow-sm transition-all duration-200"
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};
