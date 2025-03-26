
import { useEffect, useRef, ReactNode } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up" | "down" | "fade" | "scale";
}

const MotionWrapper = ({ 
  children, 
  className = "", 
  delay = 0,
  direction = "up" 
}: MotionWrapperProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (ref.current) {
              const animateClass = getAnimationClass();
              ref.current.classList.add(animateClass);
              ref.current.style.opacity = "1";
            }
          }, delay);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [delay, direction]);

  // Define animation classes based on direction
  const getAnimationClass = () => {
    switch (direction) {
      case "left":
        return "animate-slide-from-left";
      case "right":
        return "animate-slide-from-right";
      case "up":
        return "animate-fade-in";
      case "down":
        return "animate-slide-in";
      case "scale":
        return "animate-scale-in";
      case "fade":
      default:
        return "animate-fade-in";
    }
  };

  return (
    <div 
      ref={ref} 
      className={`opacity-0 transition-all duration-500 ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default MotionWrapper;
