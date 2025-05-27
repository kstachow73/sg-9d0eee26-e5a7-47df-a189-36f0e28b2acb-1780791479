
import { useState, useEffect } from "react";

interface UseImageLoadingProps {
  src: string;
  onLoad?: () => void;
  onError?: () => void;
}

export function useImageLoading({ src, onLoad, onError }: UseImageLoadingProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;
    
    setIsLoading(true);
    setIsError(false);
    
    const img = new Image();
    img.src = src;
    
    img.onload = () => {
      setIsLoading(false);
      setImageSrc(src);
      if (onLoad) onLoad();
    };
    
    img.onerror = () => {
      setIsLoading(false);
      setIsError(true);
      if (onError) onError();
    };
    
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src, onLoad, onError]);

  return { isLoading, isError, imageSrc };
}
