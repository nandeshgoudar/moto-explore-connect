
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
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
          <Carousel className="max-w-5xl mx-auto">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src={image.src}
                        alt={image.alt}
                        className={`w-full h-[400px] ${
                          image.fit === "contain" 
                            ? "object-contain bg-gray-100" 
                            : "object-cover"
                        }`}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default Gallery;
