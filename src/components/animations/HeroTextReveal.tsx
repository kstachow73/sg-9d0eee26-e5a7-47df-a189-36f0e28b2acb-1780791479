// START: hero-text-split-staggered-reveal
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroTextRevealProps {
  title: string;
  subtitle?: string;
  className?: string;
  autoStart?: boolean;
  delay?: number;
}

export default function HeroTextReveal({ 
  title, 
  subtitle, 
  className = "",
  autoStart = true,
  delay = 0 
}: HeroTextRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const words = title.split(' ');
  const subtitleWords = subtitle ? subtitle.split(' ') : [];

  useEffect(() => {
    if (autoStart) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [autoStart, delay]);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setCurrentWordIndex(prev => {
          if (prev < words.length - 1) {
            return prev + 1;
          }
          clearInterval(interval);
          return prev;
        });
      }, 150);

      return () => clearInterval(interval);
    }
  }, [isVisible, words.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -90,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
        duration: 0.8
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.8
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.05,
        type: "spring",
        damping: 12,
        stiffness: 200
      }
    })
  };

  const subtitleVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: words.length * 0.1 + 0.5,
        type: "spring",
        damping: 15,
        stiffness: 100,
        duration: 1
      }
    }
  };

  return (
    <div ref={containerRef} className={`text-center ${className}`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="overflow-hidden"
      >
        {/* Main title with word-by-word reveal */}
        <div className="mb-4">
          {words.map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              variants={wordVariants}
              className="inline-block mr-3 text-4xl md:text-6xl font-bold text-sage-800"
              style={{
                transformOrigin: "center bottom",
                perspective: "1000px"
              }}
            >
              {word.split('').map((letter, letterIndex) => (
                <motion.span
                  key={letterIndex}
                  variants={letterVariants}
                  custom={letterIndex}
                  className="inline-block"
                  style={{
                    transformOrigin: "center bottom"
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </div>

        {/* Subtitle with fade-in */}
        {subtitle && (
          <motion.p
            variants={subtitleVariants}
            className="text-xl md:text-2xl text-sage-600 max-w-3xl mx-auto leading-relaxed"
          >
            {subtitleWords.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { 
                  opacity: 1, 
                  y: 0,
                  transition: {
                    delay: words.length * 0.1 + 0.7 + (index * 0.1),
                    duration: 0.6
                  }
                } : { opacity: 0, y: 20 }}
              >
                {word}
              </motion.span>
            ))}
          </motion.p>
        )}

        {/* Decorative elements */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isVisible ? { 
            scaleX: 1, 
            opacity: 1,
            transition: {
              delay: words.length * 0.1 + 1.2,
              duration: 0.8,
              ease: "easeOut"
            }
          } : { scaleX: 0, opacity: 0 }}
          className="w-24 h-1 bg-gradient-to-r from-sage-400 to-sage-600 mx-auto mt-8 rounded-full"
          style={{ transformOrigin: "left center" }}
        />
      </motion.div>

      {/* Floating particles effect */}
      <AnimatePresence>
        {isVisible && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0, 
                  scale: 0,
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight
                }}
                animate={{ 
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0],
                  y: [window.innerHeight, -100],
                  transition: {
                    duration: 3 + Math.random() * 2,
                    delay: Math.random() * 2,
                    repeat: Infinity,
                    repeatDelay: Math.random() * 3
                  }
                }}
                className="absolute w-2 h-2 bg-sage-400 rounded-full"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
