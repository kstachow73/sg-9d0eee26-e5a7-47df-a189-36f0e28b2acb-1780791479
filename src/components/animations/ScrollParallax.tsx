
// START: scroll-based-parallax-layers
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxLayer {
  id: string;
  content: React.ReactNode;
  speed: number;
  zIndex?: number;
  className?: string;
}

interface ScrollParallaxProps {
  layers: ParallaxLayer[];
  height?: string;
  className?: string;
}

// Individual layer component to properly scope React hooks
function ParallaxLayerComponent({
  layer,
  elementTop,
  clientHeight,
  scrollY
}: {
  layer: ParallaxLayer;
  elementTop: number;
  clientHeight: number;
  scrollY: any;
}) {
  // Now we can safely use hooks at the top level of this component
  const y = useTransform(
    scrollY,
    [elementTop - clientHeight, elementTop + clientHeight],
    [-clientHeight * layer.speed, clientHeight * layer.speed]
  );
  
  const springY = useSpring(y, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ 
        y: springY,
        zIndex: layer.zIndex || 1,
        position: "absolute",
        inset: 0
      }}
      className={layer.className || ''}
    >
      {layer.content}
    </motion.div>
  );
}

export default function ScrollParallax({ 
  layers, 
  height = "100vh",
  className = "" 
}: ScrollParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [elementTop, setElementTop] = useState(0);
  const [clientHeight, setClientHeight] = useState(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const onResize = () => {
      setElementTop(element.offsetTop);
      setClientHeight(window.innerHeight);
    };

    onResize();
    window.addEventListener("resize", onResize);
    
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ height }}
    >
      {layers.map((layer) => (
        <ParallaxLayerComponent
          key={layer.id}
          layer={layer}
          elementTop={elementTop}
          clientHeight={clientHeight}
          scrollY={scrollY}
        />
      ))}
    </div>
  );
}

// Example usage component
export function ParallaxHeroSection() {
  const layers: ParallaxLayer[] = [
    {
      id: "background",
      speed: 0.5,
      zIndex: 1,
      content: (
        <div className="w-full h-full bg-gradient-to-br from-sage-100 via-sage-50 to-white">
          <div className="absolute inset-0 bg-[url('/patterns/dots.svg')] opacity-30" />
        </div>
      )
    },
    {
      id: "midground",
      speed: 0.3,
      zIndex: 2,
      content: (
        <div className="flex items-center justify-center h-full">
          <div className="text-center space-y-6 px-4">
            <div className="w-32 h-32 mx-auto bg-sage-200 rounded-full opacity-20 animate-pulse" />
            <div className="w-48 h-48 mx-auto bg-sage-300 rounded-full opacity-10 animate-pulse delay-1000" />
          </div>
        </div>
      )
    },
    {
      id: "foreground",
      speed: 0.1,
      zIndex: 3,
      content: (
        <div className="flex items-center justify-center h-full">
          <div className="text-center space-y-6 px-4 max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-5xl md:text-7xl font-bold text-sage-800"
            >
              Mental Health
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-xl md:text-2xl text-sage-600"
            >
              Professional support for your healing journey
            </motion.p>
          </div>
        </div>
      )
    },
    {
      id: "floating-elements",
      speed: -0.2,
      zIndex: 4,
      content: (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0,
                x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
                y: typeof window !== "undefined" ? Math.random() * window.innerHeight : 0
              }}
              animate={{ 
                opacity: [0, 0.6, 0],
                y: typeof window !== "undefined" ? [window.innerHeight, -100] : [0, -100],
                x: typeof window !== "undefined" ? [
                  Math.random() * window.innerWidth,
                  Math.random() * window.innerWidth
                ] : [0, 0]
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute w-1 h-1 bg-sage-400 rounded-full"
            />
          ))}
        </div>
      )
    }
  ];

  return <ScrollParallax layers={layers} height="100vh" className="relative" />;
}
// END: scroll-based-parallax-layers
