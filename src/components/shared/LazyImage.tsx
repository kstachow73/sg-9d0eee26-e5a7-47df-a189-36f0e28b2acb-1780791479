
import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import { useInView } from "react-intersection-observer";

interface LazyImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  fallbackSrc?: string;
  placeholderColor?: string;
  threshold?: number;
  rootMargin?: string;
  loadingIndicator?: React.ReactNode;
  onLoadingComplete?: (result: { naturalWidth: number; naturalHeight: number }) => void;
  containerClassName?: string;
}

/**
 * A component that lazy loads images with IntersectionObserver
 * 
 * @param src - Image source
 * @param alt - Image alt text
 * @param width - Image width
 * @param height - Image height
 * @param fallbackSrc - Fallback image source if main image fails to load
 * @param placeholderColor - Background color for placeholder
 * @param threshold - Intersection observer threshold
 * @param rootMargin - Intersection observer root margin
 * @param loadingIndicator - Custom loading indicator
 * @param onLoadingComplete - Callback when image loading completes
 * @param containerClassName - Container class name
 * @param props - Other image props
 */
export default function LazyImage({
  src,
  alt,
  width,
  height,
  fallbackSrc,
  placeholderColor = "#f3f4f6",
  threshold = 0.1,
  rootMargin = "200px 0px",
  loadingIndicator,
  onLoadingComplete,
  containerClassName = "",
  ...props
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  
  // Set up intersection observer
  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce: true
  });
  
  // Handle image load
  const handleLoad = (result: { naturalWidth: number; naturalHeight: number }) => {
    setIsLoaded(true);
    if (onLoadingComplete) {
      onLoadingComplete(result);
    }
  };
  
  // Handle image error
  const handleError = () => {
    setIsError(true);
    if (fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };
  
  // Update ARIA attributes based on loading state
  const getAriaAttributes = () => {
    if (!isLoaded) {
      return {
        "aria-busy": true,
        "aria-label": `Loading image: ${alt}`
      };
    }
    
    if (isError && !fallbackSrc) {
      return {
        "aria-hidden": true
      };
    }
    
    return {};
  };
  
  return (
    <div 
      ref={ref}
      className={`relative overflow-hidden ${containerClassName}`}
      style={{ 
        width: typeof width === 'number' ? `${width}px` : width, 
        height: typeof height === 'number' ? `${height}px` : height,
        backgroundColor: placeholderColor
      }}
      {...getAriaAttributes()}
    >
      {inView && (
        <>
          <Image
            src={currentSrc}
            alt={alt}
            width={typeof width === 'number' ? width : parseInt(width as string, 10)}
            height={typeof height === 'number' ? height : parseInt(height as string, 10)}
            className={`
              transition-opacity duration-300
              ${isLoaded ? 'opacity-100' : 'opacity-0'}
            `}
            onLoadingComplete={handleLoad}
            onError={handleError}
            loading="lazy"
            {...props}
          />
          
          {!isLoaded && loadingIndicator && (
            <div className="absolute inset-0 flex items-center justify-center">
              {loadingIndicator}
            </div>
          )}
          
          {isError && !fallbackSrc && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500">
              <span>Image failed to load</span>
            </div>
          )}
        </>
      )}
      
      {!inView && (
        <div 
          className="w-full h-full bg-gray-100"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
