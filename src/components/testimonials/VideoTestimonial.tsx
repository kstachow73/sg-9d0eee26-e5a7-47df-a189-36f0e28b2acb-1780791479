
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

interface VideoTestimonialProps {
  video: {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    videoUrl: string;
    patientName: string;
    patientAge?: number;
    concern: string;
  };
}

function VideoTestimonialContent({ video }: VideoTestimonialProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Dialog>
      <Card className="overflow-hidden h-full flex flex-col">
        <div className="relative aspect-video">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            style={{ objectFit: "cover" }}
            className="transition-transform duration-300 hover:scale-105"
          />
          <DialogTrigger asChild>
            <Button
              variant="default"
              size="icon"
              className="absolute inset-0 m-auto bg-sage-600/80 hover:bg-sage-700/90 h-14 w-14 rounded-full"
              onClick={() => setIsPlaying(true)}
            >
              <Play className="h-6 w-6 text-white" />
              <span className="sr-only">Play video</span>
            </Button>
          </DialogTrigger>
        </div>
        <CardContent className="flex flex-col flex-grow p-5">
          <div className="mb-2">
            <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-sage-100 text-sage-800">
              {video.concern}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
          <p className="text-gray-600 text-sm mb-4 flex-grow">{video.description}</p>
          <div className="text-sm text-gray-500">
            {video.patientName}
            {video.patientAge && <span>, {video.patientAge}</span>}
          </div>
        </CardContent>
      </Card>
      
      <DialogContent className="sm:max-w-3xl">
        <div className="aspect-video w-full">
          {isPlaying ? (
            <iframe
              width="100%"
              height="100%"
              src={`${video.videoUrl}?autoplay=1`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <p>Video loading...</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Wrap the component with ClientOnlyWithFallback to prevent hydration errors
export default function VideoTestimonial(props: VideoTestimonialProps) {
  return (
    <ClientOnlyWithFallback
      fallback={
        <Card className="overflow-hidden h-full flex flex-col">
          <div className="relative aspect-video bg-gray-200 animate-pulse"></div>
          <CardContent className="flex flex-col flex-grow p-5">
            <div className="mb-2">
              <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-gray-200 w-20 h-5"></span>
            </div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-16 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          </CardContent>
        </Card>
      }
    >
      <VideoTestimonialContent {...props} />
    </ClientOnlyWithFallback>
  );
}
