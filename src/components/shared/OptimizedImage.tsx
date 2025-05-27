
import { memo, useState, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  sizes?: string;
  fill?: boolean;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
  fallbackSrc?: string;
}

const OptimizedImage = memo(function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  quality = 85,
  placeholder = 'empty',
  blurDataURL,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  fill = false,
  objectFit = 'cover',
  loading = 'lazy',
  onLoad: externalOnLoad,
  onError: externalOnError,
  fallbackSrc
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  // Optimize image URL if from Unsplash
  const optimizedSrc = useMemo(() => {
    if (imgSrc.includes('unsplash.com')) {
      // Add optimization parameters for Unsplash images
      const params = new URLSearchParams();
      if (width) params.append('w', width.toString());
      if (height) params.append('h', height.toString());
      params.append('q', quality.toString());
      params.append('auto', 'format');
      params.append('fit', 'crop');
      
      // Check if URL already has parameters
      return imgSrc.includes('?') 
        ? `${imgSrc}&${params.toString()}`
        : `${imgSrc}?${params.toString()}`;
    }
    return imgSrc;
  }, [imgSrc, width, height, quality]);

  // Generate a low-quality placeholder if not provided
  const generatedBlurDataURL = useMemo(() => {
    if (blurDataURL) return blurDataURL;
    if (imgSrc.includes('unsplash.com')) {
      return `${imgSrc.split('?')[0]}?w=20&q=10&blur=10`;
    }
    return undefined;
  }, [imgSrc, blurDataURL]);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
    externalOnLoad?.();
  }, [externalOnLoad]);

  const handleError = useCallback(() => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    } else {
      setIsLoading(false);
      setHasError(true);
      externalOnError?.();
    }
  }, [externalOnError, fallbackSrc, imgSrc]);

  if (hasError) {
    return (
      <div 
        className={cn(
          'flex items-center justify-center bg-gray-200 text-gray-500',
          fill && 'aspect-video',
          className
        )}
        role="img"
        aria-label={`Image failed to load: ${alt}`}
      >
        <span className="text-sm">Image failed to load</span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {isLoading && (
        <div 
          className="absolute inset-0 bg-gray-200 animate-pulse" 
          aria-hidden="true"
        />
      )}
      <Image
        src={optimizedSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        quality={quality}
        placeholder={generatedBlurDataURL ? 'blur' : placeholder}
        blurDataURL={generatedBlurDataURL}
        sizes={sizes}
        loading={loading}
        onLoad={handleLoad}
        onError={handleError}
        className={cn(
          'transition-opacity duration-300 will-change-opacity',
          isLoading ? 'opacity-0' : 'opacity-100',
          fill && `object-${objectFit}`
        )}
      />
    </div>
  );
});

export default OptimizedImage;
