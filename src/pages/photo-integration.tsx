
import { useState, useRef, useCallback } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, Download, Image as ImageIcon, RefreshCw, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

// Helper function to create an image element in the browser
const createBrowserImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = document.createElement("img");
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

export default function PhotoIntegrationPage() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");
  const [settings, setSettings] = useState({
    brightness: 0,
    contrast: 0,
    saturation: 0,
    blur: 0,
    grayscale: false,
    sepia: false,
    removeBackground: false,
    cropToFace: false,
    enhanceQuality: true,
    style: "natural"
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setOriginalImage(event.target.result as string);
        // Apply default enhancements automatically
        processImage(event.target.result as string, {
          ...settings,
          brightness: 5,
          contrast: 10,
          enhanceQuality: true
        });
      }
    };
    reader.readAsDataURL(file);
  };
  
  const handleCameraCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement("video");
      video.srcObject = stream;
      video.play();
      
      setTimeout(() => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(video, 0, 0);
        
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
        
        const imageDataUrl = canvas.toDataURL("image/png");
        setOriginalImage(imageDataUrl);
        processImage(imageDataUrl, settings);
      }, 1000);
    } catch (error) {
      console.error("Error accessing camera:", error);
      alert("Could not access camera. Please check permissions.");
    }
  };
  
  const processImage = useCallback(async (imgSrc: string, imgSettings: typeof settings) => {
    setIsProcessing(true);
    
    try {
      // In a real app, we might send this to an API for processing
      // For demo purposes, we'll do simple processing client-side
      const img = await createBrowserImage(imgSrc);
      
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      
      if (!ctx) {
        throw new Error("Could not get canvas context");
      }
      
      // Set canvas dimensions
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw original image
      ctx.drawImage(img, 0, 0);
      
      // Apply filters based on settings
      let filters = [];
      
      if (imgSettings.brightness !== 0) {
        filters.push(`brightness(${100 + imgSettings.brightness * 2}%)`);
      }
      
      if (imgSettings.contrast !== 0) {
        filters.push(`contrast(${100 + imgSettings.contrast * 2}%)`);
      }
      
      if (imgSettings.saturation !== 0) {
        filters.push(`saturate(${100 + imgSettings.saturation * 2}%)`);
      }
      
      if (imgSettings.blur > 0) {
        filters.push(`blur(${imgSettings.blur / 10}px)`);
      }
      
      if (imgSettings.grayscale) {
        filters.push("grayscale(100%)");
      }
      
      if (imgSettings.sepia) {
        filters.push("sepia(50%)");
      }
      
      // Apply filters
      if (filters.length > 0) {
        ctx.filter = filters.join(" ");
        ctx.drawImage(img, 0, 0);
      }
      
      // Get processed image data
      const processedDataUrl = canvas.toDataURL("image/png");
      setProcessedImage(processedDataUrl);
    } catch (error) {
      console.error("Error processing image:", error);
    } finally {
      setIsProcessing(false);
    }
  }, []);
  
  const handleSettingChange = (key: keyof typeof settings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    if (originalImage) {
      processImage(originalImage, newSettings);
    }
  };
  
  const handleDownload = () => {
    if (!processedImage) return;
    
    const link = document.createElement("a");
    link.href = processedImage;
    link.download = "processed-headshot.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleReset = () => {
    setSettings({
      brightness: 0,
      contrast: 0,
      saturation: 0,
      blur: 0,
      grayscale: false,
      sepia: false,
      removeBackground: false,
      cropToFace: false,
      enhanceQuality: true,
      style: "natural"
    });
    
    if (originalImage) {
      processImage(originalImage, {
        brightness: 0,
        contrast: 0,
        saturation: 0,
        blur: 0,
        grayscale: false,
        sepia: false,
        removeBackground: false,
        cropToFace: false,
        enhanceQuality: true,
        style: "natural"
      });
    }
  };
  
  return (
    <Layout>
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Professional Headshot Editor
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Create a polished, professional headshot for your therapy profile with our easy-to-use editor.
              </p>
            </div>
            
            <ClientOnlyWithFallback
              fallback={
                <div className="bg-gray-50 p-8 rounded-lg text-center">
                  <p className="text-gray-500">Loading headshot editor...</p>
                </div>
              }
            >
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Therapist Headshot Editor</CardTitle>
                  <CardDescription>
                    Upload a photo or take one with your camera, then customize it for your professional profile.
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid grid-cols-2 mb-8">
                      <TabsTrigger value="upload">Upload Photo</TabsTrigger>
                      <TabsTrigger value="camera">Use Camera</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="upload" className="space-y-4">
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                        <Upload className="h-10 w-10 text-gray-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Upload Your Photo</h3>
                        <p className="text-gray-500 mb-4 max-w-md">
                          Drag and drop your image here, or click to browse. For best results, use a well-lit photo with a neutral background.
                        </p>
                        <Button 
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-sage-600 hover:bg-sage-700"
                        >
                          Select Image
                        </Button>
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          className="hidden" 
                          accept="image/*" 
                          onChange={handleFileChange}
                        />
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="camera" className="space-y-4">
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                        <Camera className="h-10 w-10 text-gray-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Take a Photo</h3>
                        <p className="text-gray-500 mb-4 max-w-md">
                          Use your device's camera to take a professional headshot. Make sure you're in a well-lit area with a clean background.
                        </p>
                        <Button 
                          onClick={handleCameraCapture}
                          className="bg-sage-600 hover:bg-sage-700"
                        >
                          Open Camera
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                  
                  {originalImage && (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Original Image</h3>
                        <div className="relative aspect-square overflow-hidden rounded-lg border border-gray-200">
                          <Image
                            src={originalImage}
                            alt="Original image"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Processed Image</h3>
                        <div className="relative aspect-square overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                          {isProcessing ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <RefreshCw className="h-8 w-8 text-sage-600 animate-spin" />
                            </div>
                          ) : processedImage ? (
                            <Image
                              src={processedImage}
                              alt="Processed image"
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ImageIcon className="h-8 w-8 text-gray-300" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {originalImage && (
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold mb-4">Adjust Image Settings</h3>
                      
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <div className="flex justify-between mb-2">
                                <Label htmlFor="brightness">Brightness</Label>
                                <span className="text-gray-500 text-sm">{settings.brightness}</span>
                              </div>
                              <Slider
                                id="brightness"
                                min={-50}
                                max={50}
                                step={1}
                                value={[settings.brightness]}
                                onValueChange={(value) => handleSettingChange("brightness", value[0])}
                              />
                            </div>
                            
                            <div>
                              <div className="flex justify-between mb-2">
                                <Label htmlFor="contrast">Contrast</Label>
                                <span className="text-gray-500 text-sm">{settings.contrast}</span>
                              </div>
                              <Slider
                                id="contrast"
                                min={-50}
                                max={50}
                                step={1}
                                value={[settings.contrast]}
                                onValueChange={(value) => handleSettingChange("contrast", value[0])}
                              />
                            </div>
                            
                            <div>
                              <div className="flex justify-between mb-2">
                                <Label htmlFor="saturation">Saturation</Label>
                                <span className="text-gray-500 text-sm">{settings.saturation}</span>
                              </div>
                              <Slider
                                id="saturation"
                                min={-50}
                                max={50}
                                step={1}
                                value={[settings.saturation]}
                                onValueChange={(value) => handleSettingChange("saturation", value[0])}
                              />
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="style" className="mb-2 block">Image Style</Label>
                              <Select
                                value={settings.style}
                                onValueChange={(value) => handleSettingChange("style", value)}
                              >
                                <SelectTrigger id="style">
                                  <SelectValue placeholder="Select style" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="natural">Natural</SelectItem>
                                  <SelectItem value="professional">Professional</SelectItem>
                                  <SelectItem value="warm">Warm</SelectItem>
                                  <SelectItem value="cool">Cool</SelectItem>
                                  <SelectItem value="vintage">Vintage</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id="enhanceQuality"
                                checked={settings.enhanceQuality}
                                onChange={(e) => handleSettingChange("enhanceQuality", e.target.checked)}
                                className="rounded border-gray-300"
                              />
                              <Label htmlFor="enhanceQuality">Enhance Quality</Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id="grayscale"
                                checked={settings.grayscale}
                                onChange={(e) => handleSettingChange("grayscale", e.target.checked)}
                                className="rounded border-gray-300"
                              />
                              <Label htmlFor="grayscale">Grayscale</Label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
                
                {originalImage && (
                  <CardFooter className="flex justify-between">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        onClick={handleReset}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          setOriginalImage(null);
                          setProcessedImage(null);
                        }}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Clear
                      </Button>
                    </div>
                    
                    <Button
                      onClick={handleDownload}
                      disabled={!processedImage}
                      className="bg-sage-600 hover:bg-sage-700"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </CardFooter>
                )}
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Why Professional Photos Matter</CardTitle>
                  <CardDescription>
                    A professional headshot can significantly impact how potential clients perceive your practice.
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Tips for a Great Therapy Profile Photo</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start">
                          <span className="text-sage-600 font-bold mr-2">•</span>
                          Use natural lighting when possible
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 font-bold mr-2">•</span>
                          Choose a simple, non-distracting background
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 font-bold mr-2">•</span>
                          Wear professional attire that reflects your practice style
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 font-bold mr-2">•</span>
                          Express warmth and approachability with a genuine smile
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 font-bold mr-2">•</span>
                          Ensure your face is clearly visible and well-lit
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 font-bold mr-2">•</span>
                          Avoid overly casual or distracting elements
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-sage-50 p-6 rounded-lg">
                      <div className="flex items-center mb-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
                          <Image
                            src="/portrait-bottom-right-maspdqw7.png"
                            alt="Kevin B. Stachowiak, MSW, LMSW"
                            width={64}
                            height={64}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold mb-2">Kevin B. Stachowiak, MSW, LMSW</h2>
                          <p className="text-gray-600">Licensed Masters Social Worker</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-4">
                        As a Licensed Masters Social Worker (LMSW), I bring a compassionate and evidence-based approach to therapy. My practice focuses on creating a safe, non-judgmental space where you can explore challenges and develop practical skills for lasting change.
                      </p>
                      
                      <div className="bg-white p-4 rounded-lg border border-sage-100">
                        <h4 className="font-semibold text-gray-900 mb-2">Example Profile</h4>
                        <div className="flex items-center">
                          <div className="w-12 h-12 rounded-full overflow-hidden mr-3 flex-shrink-0">
                            <Image
                              src="/portrait-bottom-right-maspdqw7.png"
                              alt="Kevin B. Stachowiak, MSW, LMSW"
                              width={48}
                              height={48}
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-semibold">Kevin B. Stachowiak, MSW, LMSW</p>
                            <p className="text-sm text-gray-500">Grand Blanc, MI • Depression, Anxiety, LGBTQ+</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ClientOnlyWithFallback>
          </div>
        </div>
      </section>
    </Layout>
  );
}
