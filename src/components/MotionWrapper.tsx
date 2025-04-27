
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
              ref.current.style.transform = "none";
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

  const getInitialStyles = () => {
    switch (direction) {
      case "left":
        return "translate-x-[-100px]";
      case "right":
        return "translate-x-[100px]";
      case "up":
        return "translate-y-[50px]";
      case "down":
        return "translate-y-[-50px]";
      case "scale":
        return "scale-95";
      case "fade":
      default:
        return "";
    }
  };

  const getAnimationClass = () => {
    switch (direction) {
      case "left":
      case "right":
        return "animate-slide-from-side";
      case "up":
      case "down":
        return "animate-slide-from-vertical";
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
      className={`opacity-0 ${getInitialStyles()} transition-all duration-700 ease-out ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default MotionWrapper;
