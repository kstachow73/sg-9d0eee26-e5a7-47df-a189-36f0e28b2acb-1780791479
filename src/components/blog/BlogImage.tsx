
import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { ErrorBoundary } from "@/components/ErrorBoundary";

interface BlogImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
}

export function BlogImage({
  src,
  alt,
  fallbackSrc = "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  ...props
}: BlogImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    }
  };

  return (
    <ErrorBoundary>
      <Image
        src={imgSrc}
        alt={alt}
        {...props}
        onError={handleError}
      />
    </ErrorBoundary>
  );
}
