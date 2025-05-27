// START: custom-cursor-trail-morphing-hover-effects
import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface CursorTrailProps {
  enabled?: boolean;
  trailLength?: number;
}

export default function CustomCursor({ enabled = true, trailLength = 8 }: CursorTrailProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState("default");
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const trailIdRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);

      // Update trail
      setTrail(prevTrail => {
        const newTrail = [
          { x: e.clientX, y: e.clientY, id: trailIdRef.current++ },
          ...prevTrail.slice(0, trailLength - 1)
        ];
        return newTrail;
      });
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.matches('button, a, [role="button"]')) {
        setIsHovering(true);
        setCursorVariant("button");
        setCursorText(target.getAttribute('data-cursor') || "");
      } else if (target.matches('input, textarea')) {
        setIsHovering(true);
        setCursorVariant("input");
      } else if (target.matches('img, video')) {
        setIsHovering(true);
        setCursorVariant("media");
      } else if (target.matches('[data-cursor-text]')) {
        setIsHovering(true);
        setCursorVariant("text");
        setCursorText(target.getAttribute('data-cursor-text') || "");
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorVariant("default");
      setCursorText("");
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, [enabled, cursorX, cursorY, trailLength]);

  if (!enabled) return null;

  const cursorVariants = {
    default: {
      scale: 1,
      backgroundColor: "rgba(34, 197, 94, 0.8)",
      mixBlendMode: "difference" as const
    },
    button: {
      scale: 2,
      backgroundColor: "rgba(34, 197, 94, 0.6)",
      mixBlendMode: "difference" as const
    },
    input: {
      scale: 0.5,
      backgroundColor: "rgba(59, 130, 246, 0.8)",
      mixBlendMode: "difference" as const
    },
    media: {
      scale: 3,
      backgroundColor: "rgba(168, 85, 247, 0.6)",
      mixBlendMode: "difference" as const
    },
    text: {
      scale: 1.5,
      backgroundColor: "rgba(34, 197, 94, 0.4)",
      mixBlendMode: "difference" as const
    }
  };

  return (
    <>
      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail particles */}
      {trail.map((point, index) => (
        <motion.div
          key={point.id}
          className="fixed pointer-events-none z-50 w-2 h-2 bg-sage-400 rounded-full"
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ 
            opacity: 0.8 - (index * 0.1), 
            scale: 1 - (index * 0.1),
            x: point.x - 4,
            y: point.y - 4
          }}
          transition={{ duration: 0.3 }}
        />
      ))}

      {/* Main cursor */}
      <motion.div
        className="fixed pointer-events-none z-50 w-8 h-8 rounded-full"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
        variants={cursorVariants}
        animate={cursorVariant}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        {cursorText && (
          <motion.div
            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-black text-white px-2 py-1 rounded text-xs whitespace-nowrap"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {cursorText}
          </motion.div>
        )}
      </motion.div>

      {/* Magnetic hover effect for buttons */}
      <motion.div
        className="fixed pointer-events-none z-40 w-16 h-16 border-2 border-sage-400 rounded-full"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: -32,
          y: -32
        }}
        animate={{
          scale: isHovering ? 1 : 0,
          opacity: isHovering ? 0.6 : 0
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
    </>
  );
}

// Hook for adding cursor interactions
export function useCursorInteraction() {
  const addCursorText = (text: string) => {
    return { 'data-cursor-text': text };
  };

  const addCursorHover = (type: string) => {
    return { 'data-cursor': type };
  };

  return { addCursorText, addCursorHover };
}
