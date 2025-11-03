import { Clock, MapPin, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionWrapper from "@/components/MotionWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const GoldenTriangle = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "Three Nations",
      description: "Where Thailand, Laos, and Myanmar meet"
    },
    {
      icon: Users,
      title: "Cultural Heritage",
      description: "Experience local traditions and interact with hill tribe communities"
    },
    {
      icon: Clock,
      title: "2-Day Adventure",
      description: "Perfect blend of riding and cultural exploration"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Chiang Mai to Mae Sai",
      description: "Begin your journey from Chiang Mai, visiting the White Temple before riding to Mae Sai on the Myanmar border. Explore local markets and enjoy authentic northern Thai cuisine.",
      distance: "~260km"
    },
    {
      day: 2,
      title: "Golden Triangle and Return to Chiang Mai",
      description: "Ride to the actual Golden Triangle point where the three countries meet. Visit the Opium Museum, take a short boat ride on the Mekong River, and return to Chiang Mai with stops at hill tribe villages along the way.",
      distance: "~320km"
    }
  ];

  const galleryImages = [
    "/lovable-uploads/golden-triangle-group.jpeg",
    "/lovable-uploads/27e598cc-1b33-4dcb-b507-515c694e96c8.png",
    "/lovable-uploads/c0d0c9a5-81af-4a4e-a685-b6b3d0003517.png",
    "/lovable-uploads/acbb138b-6c0f-4f8b-b6bb-e2064d840555.png",
    "/lovable-uploads/6db7f27c-4660-4b6e-ac55-f442d05ae4c5.png"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Golden Triangle</h1>
            <p className="text-xl md:text-2xl mb-8">Where Three Nations Meet</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Explore the Famous Golden Triangle</h2>
              <p className="text-lg text-motoGray mb-6">
                Explore the famous Golden Triangle where Thailand, Laos, and Myanmar meet in this cultural and scenic adventure. Our 2-day Golden Triangle adventure takes you from Chiang Mai to the historic meeting point of three nations.
              </p>
              <p className="text-lg text-motoGray mb-6">
                This compact but comprehensive trip allows you to experience the unique heritage of the Golden Triangle region, its fascinating history, and the diverse cultures that call it home. Visit the stunning White Temple, experience the border town of Mae Sai, and take a memorable Mekong River boat ride.
              </p>
              <p className="text-lg text-motoGray">
                <strong>What's Included:</strong> The tour price covers big bikes, fuel, accommodation, and all attraction tickets. Food is not included, giving riders the flexibility to choose meals based on their appetite and preferences throughout the journey.
              </p>
            </div>
          </MotionWrapper>

          {/* Highlights */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {highlights.map((highlight, index) => (
              <MotionWrapper key={highlight.title} delay={index * 100 + 200}>
                <Card className="text-center h-full">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-motoBlue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <highlight.icon className="w-8 h-8 text-motoBlue" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                    <p className="text-motoGray">{highlight.description}</p>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="section bg-motoLight">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="mb-4">2-Day Itinerary</h2>
              <p className="text-lg text-motoGray">
                A carefully planned route through the historic Golden Triangle region
              </p>
            </div>
          </MotionWrapper>

          <div className="max-w-4xl mx-auto space-y-6">
            {itinerary.map((day, index) => (
              <MotionWrapper key={day.day} delay={index * 100 + 200}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-motoBlue text-white rounded-full flex items-center justify-center font-bold text-lg">
                        Day {day.day}
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-xl font-semibold mb-2">{day.title}</h3>
                        <p className="text-motoGray mb-2">{day.description}</p>
                        <p className="text-sm text-motoBlue font-medium">{day.distance}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="mb-4">Gallery</h2>
              <p className="text-lg text-motoGray">
                Stunning landscapes and cultural highlights from the Golden Triangle
              </p>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={200}>
            <Carousel className="max-w-5xl mx-auto">
              <CarouselContent>
                {galleryImages.map((image, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-2">
                      <div className="aspect-[4/3] overflow-hidden rounded-lg">
                        <img
                          src={image}
                          alt={`Golden Triangle ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </MotionWrapper>
        </div>
      </section>

      {/* Booking Section */}
      <section className="section bg-motoLight">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <MotionWrapper>
              <div className="text-center mb-12">
                <h2 className="mb-4">Book Your Golden Triangle Adventure</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 2-day cultural journey
                </p>
              </div>
            </MotionWrapper>

            <div className="grid md:grid-cols-2 gap-8">
              <MotionWrapper delay={200}>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Trip Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-motoBlue" />
                        <span>2 Days / 1 Night</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>Chiang Mai Loop</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 8 riders)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">₹40,000</span>
                      </div>
                      <p className="text-sm text-motoGray mt-2">₹20,000 passenger/pillion</p>
                    </div>
                  </CardContent>
                </Card>
              </MotionWrapper>

              <MotionWrapper delay={300}>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Upcoming Dates</h3>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>December 12-13, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>January 16-17, 2026</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>February 13-14, 2026</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Button className="w-full" size="lg">
                        Book Now
                      </Button>
                      <Button variant="outline" className="w-full" size="lg">
                        Contact Us
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </MotionWrapper>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GoldenTriangle;
