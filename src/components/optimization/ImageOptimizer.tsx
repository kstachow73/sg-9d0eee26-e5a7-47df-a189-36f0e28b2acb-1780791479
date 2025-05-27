
import { memo, useMemo } from 'react';
import Image, { ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

interface ImageOptimizerProps extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackSrc?: string;
  optimizationLevel?: 'low' | 'medium' | 'high';
  lazyLoadThreshold?: number;
  blurhash?: string;
  aspectRatio?: number;
  containerClassName?: string;
}

const ImageOptimizer = memo(function ImageOptimizer({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  className,
  optimizationLevel = 'medium',
  lazyLoadThreshold = 0.1,
  blurhash,
  aspectRatio,
  containerClassName,
  ...props
}: ImageOptimizerProps) {
  // Generate optimized image URL based on source and optimization level
  const optimizedSrc = useMemo(() => {
    // Skip optimization for data URLs or relative paths
    if (src.startsWith('data:') || src.startsWith('/')) {
      return src;
    }

    // Handle Unsplash images
    if (src.includes('unsplash.com')) {
      const qualityMap = { low: 60, medium: 80, high: 90 };
      const quality = qualityMap[optimizationLevel];
      
      // Check if URL already has parameters
      const separator = src.includes('?') ? '&' : '?';
      
      // Add optimization parameters
      return `${src}${separator}q=${quality}&auto=format&fit=crop`;
    }
    
    return src;
  }, [src, optimizationLevel]);

  // Generate placeholder blur data URL if blurhash is provided
  const blurDataURL = useMemo(() => {
    if (blurhash) {
      return blurhash;
    }
    
    // For Unsplash images, generate a tiny version for blur placeholder
    if (src.includes('unsplash.com')) {
      const separator = src.includes('?') ? '&' : '?';
      return `${src}${separator}w=20&q=20&blur=10`;
    }
    
    return undefined;
  }, [src, blurhash]);

  // Calculate aspect ratio container style if provided
  const containerStyle = useMemo(() => {
    if (!aspectRatio) return {};
    
    return {
      position: 'relative' as const,
      paddingBottom: `${(1 / aspectRatio) * 100}%`,
      overflow: 'hidden' as const
    };
  }, [aspectRatio]);

  // Handle image loading priority based on viewport position
  const loadingStrategy = useMemo(() => {
    if (props.priority) {
      return {
        loading: 'eager' as const,
        priority: true
      };
    }
    
    return {
      loading: 'lazy' as const,
      priority: false
    };
  }, [props.priority]);

  return (
    <div 
      className={cn("overflow-hidden", containerClassName)}
      style={aspectRatio ? containerStyle : {}}
    >
      <Image
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        className={cn(
          "transition-opacity duration-300 will-change-opacity",
          aspectRatio && "absolute inset-0 w-full h-full object-cover",
          className
        )}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        onError={(e) => {
          if (fallbackSrc) {
            (e.target as HTMLImageElement).src = fallbackSrc;
          }
        }}
        {...loadingStrategy}
        {...props}
      />
    </div>
  );
});

export default ImageOptimizer;
