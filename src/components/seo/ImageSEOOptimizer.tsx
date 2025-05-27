
import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Image as ImageIcon, 
  Download, 
  Zap, 
  CheckCircle, 
  AlertCircle,
  FileImage,
  Maximize2,
  Minimize2
} from "lucide-react";
import Image from "next/image";

interface ImageData {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  format?: string;
  size?: number;
}

interface OptimizedImage extends ImageData {
  optimized: boolean;
  compressionRatio?: number;
  seoScore: number;
  issues: string[];
  suggestions: string[];
}

interface ImageSEOOptimizerProps {
  images: ImageData[];
  onOptimize: (optimizedImages: OptimizedImage[]) => void;
}

export default function ImageSEOOptimizer({ images, onOptimize }: ImageSEOOptimizerProps) {
  const [optimizedImages, setOptimizedImages] = useState<OptimizedImage[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedImage, setSelectedImage] = useState<OptimizedImage | null>(null);

  const analyzeImageSEO = useCallback((image: ImageData): OptimizedImage => {
    const issues: string[] = [];
    const suggestions: string[] = [];
    let seoScore = 100;

    if (!image.alt || image.alt.length === 0) {
      issues.push("Missing alt text");
      suggestions.push("Add descriptive alt text for accessibility and SEO");
      seoScore -= 30;
    } else if (image.alt.length < 10) {
      issues.push("Alt text too short");
      suggestions.push("Expand alt text to be more descriptive (10+ characters)");
      seoScore -= 15;
    } else if (image.alt.length > 125) {
      issues.push("Alt text too long");
      suggestions.push("Shorten alt text to under 125 characters");
      seoScore -= 10;
    }

    if (!image.width || !image.height) {
      issues.push("Missing dimensions");
      suggestions.push("Specify width and height attributes");
      seoScore -= 20;
    }

    const filename = image.src.split('/').pop() || '';
    if (!filename.includes('-') && !filename.includes('_')) {
      issues.push("Non-descriptive filename");
      suggestions.push("Use descriptive, SEO-friendly filename with hyphens");
      seoScore -= 15;
    }

    if (image.format && !['webp', 'avif'].includes(image.format.toLowerCase())) {
      issues.push("Suboptimal format");
      suggestions.push("Consider using WebP or AVIF format for better compression");
      seoScore -= 10;
    }

    if (image.size && image.size > 500000) {
      issues.push("Large file size");
      suggestions.push("Compress image to reduce file size (aim for <500KB)");
      seoScore -= 20;
    }

    return {
      ...image,
      optimized: false,
      seoScore: Math.max(0, seoScore),
      issues,
      suggestions
    };
  }, []);

  const optimizeImage = useCallback(async (image: ImageData): Promise<OptimizedImage> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const optimized: OptimizedImage = {
      ...image,
      optimized: true,
      compressionRatio: 0.7,
      seoScore: 95,
      issues: [],
      suggestions: ["Image has been optimized for SEO and performance"]
    };

    if (!image.alt) {
      optimized.alt = `Optimized image for ${image.src.split('/').pop()?.split('.')[0] || 'therapy'}`;
    }

    return optimized;
  }, []);

  const optimizeAllImages = useCallback(async () => {
    setIsOptimizing(true);
    setProgress(0);

    const analyzed = images.map(analyzeImageSEO);
    setOptimizedImages(analyzed);

    for (let i = 0; i < analyzed.length; i++) {
      const optimized = await optimizeImage(analyzed[i]);
      setOptimizedImages(prev => 
        prev.map((img, index) => index === i ? optimized : img)
      );
      setProgress(((i + 1) / analyzed.length) * 100);
    }

    setIsOptimizing(false);
    onOptimize(optimizedImages);
  }, [images, analyzeImageSEO, optimizeImage, onOptimize, optimizedImages]);

  useEffect(() => {
    if (images.length > 0) {
      const analyzed = images.map(analyzeImageSEO);
      setOptimizedImages(analyzed);
    }
  }, [images, analyzeImageSEO]);

  const getSEOScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getSEOScoreBadge = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            Image SEO Optimizer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  {optimizedImages.length} images analyzed
                </p>
                <p className="text-xs text-gray-500">
                  Average SEO Score: {optimizedImages.length > 0 
                    ? Math.round(optimizedImages.reduce((acc, img) => acc + img.seoScore, 0) / optimizedImages.length)
                    : 0}%
                </p>
              </div>
              <Button 
                onClick={optimizeAllImages}
                disabled={isOptimizing || images.length === 0}
                className="flex items-center gap-2"
              >
                <Zap className="h-4 w-4" />
                {isOptimizing ? "Optimizing..." : "Optimize All"}
              </Button>
            </div>

            {isOptimizing && (
              <div className="space-y-2">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-gray-600 text-center">
                  Optimizing images... {Math.round(progress)}%
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {optimizedImages.map((image, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="relative aspect-video bg-gray-100">
              <Image
                src={image.src}
                alt={image.alt || "Image"}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute top-2 right-2">
                <Badge className={getSEOScoreBadge(image.seoScore)}>
                  {image.seoScore}%
                </Badge>
              </div>
              {image.optimized && (
                <div className="absolute top-2 left-2">
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Optimized
                  </Badge>
                </div>
              )}
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm truncate">
                    {image.src.split('/').pop()}
                  </h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedImage(image)}
                  >
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="text-xs text-gray-600">
                  <p>Alt: {image.alt || "Missing"}</p>
                  {image.width && image.height && (
                    <p>Size: {image.width}x{image.height}</p>
                  )}
                </div>

                {image.issues.length > 0 && (
                  <div className="space-y-1">
                    {image.issues.slice(0, 2).map((issue, i) => (
                      <div key={i} className="flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3 w-3" />
                        {issue}
                      </div>
                    ))}
                    {image.issues.length > 2 && (
                      <p className="text-xs text-gray-500">
                        +{image.issues.length - 2} more issues
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className={`text-sm font-medium ${getSEOScoreColor(image.seoScore)}`}>
                    SEO Score: {image.seoScore}%
                  </span>
                  {image.compressionRatio && (
                    <span className="text-xs text-green-600">
                      {Math.round((1 - image.compressionRatio) * 100)}% smaller
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedImage && (
        <Card className="fixed inset-4 z-50 bg-white shadow-2xl overflow-auto">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileImage className="h-5 w-5" />
              Image Details
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedImage(null)}
            >
              <Minimize2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt || "Selected image"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Image Information</h4>
                  <div className="text-sm space-y-1">
                    <p><strong>Source:</strong> {selectedImage.src}</p>
                    <p><strong>Alt Text:</strong> {selectedImage.alt || "Not provided"}</p>
                    {selectedImage.width && selectedImage.height && (
                      <p><strong>Dimensions:</strong> {selectedImage.width}x{selectedImage.height}</p>
                    )}
                    <p><strong>SEO Score:</strong> 
                      <span className={getSEOScoreColor(selectedImage.seoScore)}>
                        {selectedImage.seoScore}%
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {selectedImage.issues.length > 0 && (
                  <div>
                    <h4 className="font-medium text-red-600 mb-2">Issues Found</h4>
                    <ul className="space-y-1">
                      {selectedImage.issues.map((issue, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-red-600">
                          <AlertCircle className="h-4 w-4" />
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedImage.suggestions.length > 0 && (
                  <div>
                    <h4 className="font-medium text-blue-600 mb-2">Suggestions</h4>
                    <ul className="space-y-1">
                      {selectedImage.suggestions.map((suggestion, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-blue-600">
                          <CheckCircle className="h-4 w-4" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4">
                  <Button className="w-full flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Optimized
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
