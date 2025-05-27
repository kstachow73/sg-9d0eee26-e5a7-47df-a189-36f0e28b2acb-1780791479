
import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import { debounce } from "@/utils/performanceUtils";

interface ImageOptimizerProps extends Omit<ImageProps, "onLoad" | "onError"> {
  fallbackSrc?: string;
  lowQualitySrc?: string;
  placeholderColor?: string;
  lazyLoad?: boolean;
  blurEffect?: boolean;
  loadingIndicator?: React.ReactNode;
  onLoadingComplete?: (result: { naturalWidth: number; naturalHeight: number }) => void;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * A component that optimizes images for performance
 * 
 * @param src - Image source
 * @param alt - Image alt text
 * @param width - Image width
 * @param height - Image height
 * @param fallbackSrc - Fallback image source if main image fails to load
 * @param lowQualitySrc - Low quality image to show while main image loads
 * @param placeholderColor - Background color for placeholder
 * @param lazyLoad - Whether to lazy load the image
 * @param blurEffect - Whether to apply blur effect while loading
 * @param loadingIndicator - Custom loading indicator
 * @param onLoadingComplete - Callback when image loading completes
 * @param containerClassName - Container class name
 * @param priority - Whether the image is a priority image
 * @param sizes - Sizes attribute for responsive images
 * @param props - Other image props
 */
export default function ImageOptimizer({
  src,
  alt,
  width,
  height,
  fallbackSrc,
  lowQualitySrc,
  placeholderColor = "#f3f4f6",
  lazyLoad = true,
  blurEffect = true,
  loadingIndicator,
  onLoadingComplete,
  containerClassName = "",
  priority = false,
  sizes = "100vw",
  ...props
}: ImageOptimizerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(lowQualitySrc || src);
  
  // Handle image load
  const handleLoad = debounce((result: { naturalWidth: number; naturalHeight: number }) => {
    setIsLoading(false);
    if (onLoadingComplete) {
      onLoadingComplete(result);
    }
  }, 100);
  
  // Handle image error
  const handleError = () => {
    setIsError(true);
    setIsLoading(false);
    if (fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };
  
  // Update current src when lowQualitySrc is provided
  useEffect(() => {
    if (lowQualitySrc) {
      // Switch to high quality image after initial render
      const timer = setTimeout(() => {
        setCurrentSrc(src);
      }, 10);
      
      return () => clearTimeout(timer);
    }
  }, [lowQualitySrc, src]);
  
  // Generate responsive sizes if not provided
  const responsiveSizes = sizes || 
    "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";
  
  return (
    <div 
      className={`relative overflow-hidden ${containerClassName}`}
      style={{ 
        width: typeof width === 'number' ? `${width}px` : width, 
        height: typeof height === 'number' ? `${height}px` : height,
        backgroundColor: placeholderColor
      }}
      aria-busy={isLoading}
    >
      <Image
        src={currentSrc}
        alt={alt}
        width={typeof width === 'number' ? width : parseInt(width as string, 10)}
        height={typeof height === 'number' ? height : parseInt(height as string, 10)}
        className={`
          ${isLoading && blurEffect ? 'blur-sm' : 'blur-0'}
          ${isLoading ? 'scale-105' : 'scale-100'}
          transition-all duration-300
        `}
        onLoadingComplete={handleLoad}
        onError={handleError}
        loading={priority ? "eager" : lazyLoad ? "lazy" : "eager"}
        priority={priority}
        sizes={responsiveSizes}
        {...props}
      />
      
      {isLoading && loadingIndicator && (
        <div className="absolute inset-0 flex items-center justify-center">
          {loadingIndicator}
        </div>
      )}
      
      {isError && !fallbackSrc && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500">
          <span>Image failed to load</span>
        </div>
      )}
    </div>
  );
}
