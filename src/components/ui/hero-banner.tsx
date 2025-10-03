import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeroBannerProps {
  title: string;
  subtitle: string;
  discount?: string;
  discountText?: string;
  buttonText: string;
  buttonVariant?: 'default' | 'viral' | 'outline';
  image?: string;
  onButtonClick?: () => void;
  className?: string;
}

export const HeroBanner = ({
  title,
  subtitle,
  discount,
  discountText,
  buttonText,
  buttonVariant = 'default',
  image,
  onButtonClick,
  className = ''
}: HeroBannerProps) => {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-8 shadow-xl border border-white/20 ${className}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-100/30 via-transparent to-orange-100/30"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200/40 to-pink-200/40 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-orange-200/40 to-yellow-200/40 rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex-1">
          <div className="mb-3">
            <Badge variant="secondary" className="mb-3 bg-white/80 text-purple-700 border-purple-200 shadow-sm">
              {title}
            </Badge>
          </div>
          <div className="text-5xl font-black text-gray-900 mb-2 tracking-tight">
            {discount && (
              <span className="text-6xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {discount}
              </span>
            )}
            {discountText && (
              <span className="text-3xl ml-2 text-gray-700">{discountText}</span>
            )}
          </div>
          <p className="text-gray-600 text-base mb-6 font-medium">{subtitle}</p>
          <Button 
            variant={buttonVariant}
            onClick={onButtonClick}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            {buttonText}
          </Button>
        </div>
        {image && (
          <div className="flex-shrink-0 ml-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-200/50 to-pink-200/50 rounded-2xl transform rotate-3"></div>
              <img 
                src={image} 
                alt="Hero" 
                className="relative w-28 h-36 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
