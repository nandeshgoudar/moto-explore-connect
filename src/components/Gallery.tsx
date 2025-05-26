
import MotionWrapper from "./MotionWrapper";

interface GalleryImage {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
}

interface GalleryProps {
  title?: string;
  subtitle?: string;
  images: GalleryImage[];
  className?: string;
}

const Gallery = ({ title, subtitle, images, className = "" }: GalleryProps) => {
  return (
    <section className={`py-20 bg-white ${className}`}>
      <div className="container-custom">
        {(title || subtitle) && (
          <MotionWrapper>
            <div className="text-center mb-16">
              {subtitle && <span className="text-motoBlue font-medium">{subtitle}</span>}
              {title && <h2 className="mt-2 mb-6">{title}</h2>}
            </div>
          </MotionWrapper>
        )}
        
        <MotionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {images.map((image, index) => (
              <div key={index} className="overflow-hidden rounded-xl group">
                <img 
                  src={image.src}
                  alt={image.alt}
                  className={`w-full h-[300px] transition-transform duration-300 group-hover:scale-105 ${
                    index === 0 
                      ? "object-scale-down bg-gray-100" 
                      : image.fit === "contain" 
                        ? "object-contain bg-gray-100" 
                        : "object-cover"
                  }`}
                />
              </div>
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default Gallery;
