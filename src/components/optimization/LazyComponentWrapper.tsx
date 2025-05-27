
import React, { ComponentType, Suspense, useState, useEffect, memo } from 'react';
import { useInView } from 'react-intersection-observer';

interface LazyComponentWrapperProps<P = {}> {
  component: () => Promise<{ default: ComponentType<P> }>;
  fallback?: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  placeholder?: React.ReactNode;
  onLoad?: () => void;
  props?: P;
}

/**
 * A wrapper component that lazily loads a component when it comes into view.
 * This helps with performance by only loading components when they are needed.
 */
export default function LazyComponentWrapper<P = {}>({
  component,
  fallback = <div className="h-40 w-full animate-pulse bg-gray-200 rounded-md" />,
  threshold = 0.1,
  rootMargin = '200px',
  triggerOnce = true,
  delay = 0,
  placeholder,
  onLoad,
  props = {} as P
}: LazyComponentWrapperProps<P>): JSX.Element {
  const [loaded, setLoaded] = useState(false);
  const [LazyComponent, setLazyComponent] = useState<ComponentType<P> | null>(null);
  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce
  });

  useEffect(() => {
    // If component is in view, load it after the specified delay
    if (inView && !loaded) {
      const timer = setTimeout(() => {
        const loadComponent = async () => {
          try {
            const startTime = performance.now();
            const { default: Component } = await component();
            
            // Fixed: MemoExoticComponent typing mismatch
            // Use type assertion to ensure correct typing
            const MemoizedComponent = memo(Component) as ComponentType<P>;
            
            setLazyComponent(() => MemoizedComponent);
            setLoaded(true);
            
            if (onLoad) {
              onLoad();
            }
            
            if (process.env.NODE_ENV === 'development') {
              const loadTime = performance.now() - startTime;
              console.log(`Component loaded in ${loadTime.toFixed(2)}ms`);
            }
          } catch (error) {
            console.error('Failed to load component:', error);
          }
        };
        
        loadComponent();
      }, delay);
      
      return () => clearTimeout(timer);
    }
  }, [inView, loaded, component, delay, onLoad]);

  // If the component is not yet loaded, show the placeholder or fallback
  if (!loaded || !LazyComponent) {
    return (
      <div ref={ref} className="lazy-component-wrapper">
        {placeholder || fallback}
      </div>
    );
  }

  // Once loaded, render the component with Suspense for any nested lazy components
  return (
    <Suspense fallback={fallback}>
      <LazyComponent {...props} />
    </Suspense>
  );
}

// Example of correct usage with proper typing
export function ExampleUsage() {
  // This is the correct way to use memo with proper typing
  type MyComponentProps = { name: string };
  const MyComponent: React.FC<MyComponentProps> = ({ name }) => <div>Hello {name}</div>;
  const LazyComponent = memo(MyComponent);
  
  // Then you can use it like this
  return <LazyComponent name="World" />;
}

// Helper function to create a lazy-loaded component with default options
export function createLazyComponent<P = {}>(
  component: () => Promise<{ default: ComponentType<P> }>,
  options: Omit<LazyComponentWrapperProps<P>, 'component'> = {}
) {
  return function LazyLoadedComponent(props: P) {
    return (
      <LazyComponentWrapper
        component={component}
        props={props}
        {...options}
      />
    );
  };
}
