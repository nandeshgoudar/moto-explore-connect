import { Calendar, Clock, MapPin, Users } from "lucide-react";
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

const Sapa = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "Northwest Vietnam",
      description: "Explore the stunning mountain regions from Hanoi to Sapa"
    },
    {
      icon: Users,
      title: "Cultural Immersion",
      description: "Experience ethnic minority villages and local traditions"
    },
    {
      icon: Clock,
      title: "6-Day Journey",
      description: "Perfect blend of riding and cultural exploration"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Hanoi to Pom Coong",
      description: "Begin your adventure leaving the bustling capital, riding through scenic countryside towards the mountainous northwest. Experience rural Vietnam as you make your way to Pom Coong.",
      distance: "~140km"
    },
    {
      day: 2,
      title: "Pom Coong to Moc Chau",
      description: "Continue through stunning mountain passes and tea plantations. Moc Chau plateau offers breathtaking views of rolling hills covered in tea and coffee plantations.",
      distance: "~75km"
    },
    {
      day: 3,
      title: "Moc Chau to Son La",
      description: "Ride through winding mountain roads, visiting local markets and experiencing the diverse ethnic cultures of the region. Son La offers rich history and mountain scenery.",
      distance: "~115km"
    },
    {
      day: 4,
      title: "Son La to Sapa",
      description: "The most scenic day as you climb towards Sapa through dramatic mountain passes. Experience the famous Tram Ton Pass, the highest mountain pass in Vietnam.",
      distance: "~220km"
    },
    {
      day: 5,
      title: "Sapa Exploration",
      description: "Rest day to explore Sapa town, visit ethnic minority villages, trek through terraced rice fields, and experience the iconic Fansipan cable car with panoramic mountain views.",
      distance: "Local exploration"
    },
    {
      day: 6,
      title: "Sapa to Hanoi",
      description: "Return journey to Hanoi via the scenic Lao Cai route. Enjoy your final mountain views before arriving back in the capital, completing an unforgettable adventure.",
      distance: "~330km"
    }
  ];

  const galleryImages = [
    "/lovable-uploads/sapa-1.jpg",
    "/lovable-uploads/sapa-2.jpeg",
    "/lovable-uploads/sapa-3.jpeg",
    "/lovable-uploads/sapa-4.jpeg",
    "/lovable-uploads/sapa-5.jpeg",
    "/lovable-uploads/sapa-6.jpeg",
    "/lovable-uploads/sapa-7.jpeg",
    "/lovable-uploads/sapa-8.jpeg",
    "/lovable-uploads/sapa-9.jpeg",
    "/lovable-uploads/sapa-10.jpeg",
    "/lovable-uploads/sapa-11.jpeg",
    "/lovable-uploads/sapa-12.jpeg",
    "/lovable-uploads/sapa-13.jpeg",
    "/lovable-uploads/sapa-14.jpeg"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1583417319070-4a69db38a482')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Sapa Adventure</h1>
            <p className="text-xl md:text-2xl mb-8">Hanoi to Sapa Mountain Journey</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Journey Through Northwest Vietnam</h2>
              <p className="text-lg text-motoGray mb-6">
                Embark on an unforgettable 6-day motorcycle adventure from Hanoi to Sapa, traversing the stunning northwest mountains of Vietnam. This journey takes you through rolling tea plantations, dramatic mountain passes, and traditional ethnic minority villages, culminating in the breathtaking mountain town of Sapa.
              </p>
              <p className="text-lg text-motoGray mb-6">
                Experience Vietnam's most scenic mountain routes, including the famous Tram Ton Pass, and immerse yourself in the rich culture of the highland regions. Visit iconic attractions including Fansipan (the "Roof of Indochina"), the picturesque Cat Cat Village, and the spectacular Bach Long Glass Bridge. From terraced rice fields to misty mountain peaks, this ride offers the perfect blend of adventure and cultural discovery.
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
              <h2 className="mb-4">6-Day Itinerary</h2>
              <p className="text-lg text-motoGray">
                A carefully planned route through Vietnam's most beautiful northwest region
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
                Stunning landscapes and cultural highlights from the Sapa journey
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
                          alt={`Sapa journey ${index + 1}`}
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
                <h2 className="mb-4">Book Your Sapa Adventure</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 6-day mountain journey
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
                        <span>6 Days / 5 Nights</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>Hanoi to Sapa Loop</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 8 riders)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">₹84,999</span>
                      </div>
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
                        <Calendar className="w-5 h-5 text-motoBlue" />
                        <span>March 15-20, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <Calendar className="w-5 h-5 text-motoBlue" />
                        <span>April 12-17, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <Calendar className="w-5 h-5 text-motoBlue" />
                        <span>May 10-15, 2025</span>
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

export default Sapa;
