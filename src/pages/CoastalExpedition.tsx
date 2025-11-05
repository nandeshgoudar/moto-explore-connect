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

const CoastalExpedition = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "Pacific Coast Highway",
      description: "Experience dramatic ocean views and charming coastal towns"
    },
    {
      icon: Users,
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for personalized experience"
    },
    {
      icon: Clock,
      title: "10-Day Journey",
      description: "Perfect blend of coastal riding and beach exploration"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Arrival in San Francisco",
      description: "Welcome dinner and trip briefing at our boutique hotel overlooking the Bay. Meet your guides and fellow riders.",
      distance: "Arrival day"
    },
    {
      day: 2,
      title: "San Francisco to Monterey",
      description: "Begin your coastal journey south along Highway 1, stopping at Half Moon Bay and Santa Cruz.",
      distance: "~120 miles"
    },
    {
      day: 3,
      title: "Monterey to Big Sur",
      description: "Experience the legendary Big Sur coastline with dramatic cliffs and stunning ocean vistas.",
      distance: "~90 miles"
    },
    {
      day: 4,
      title: "Big Sur to San Luis Obispo",
      description: "Continue south visiting Hearst Castle and enjoying the rugged central California coast.",
      distance: "~140 miles"
    },
    {
      day: 5,
      title: "San Luis Obispo to Santa Barbara",
      description: "Explore charming coastal towns and beautiful beaches as you approach Santa Barbara.",
      distance: "~95 miles"
    },
    {
      day: 6,
      title: "Santa Barbara to Malibu",
      description: "Ride through scenic Malibu with its famous beaches and coastal mountains.",
      distance: "~80 miles"
    },
    {
      day: 7,
      title: "Rest day in Malibu",
      description: "Relax on the beach, explore local attractions, or take an optional short ride in the Santa Monica mountains.",
      distance: "Local exploration"
    },
    {
      day: 8,
      title: "Malibu to San Diego",
      description: "Complete your Pacific Coast journey through Los Angeles and Orange County to San Diego.",
      distance: "~145 miles"
    },
    {
      day: 9,
      title: "San Diego",
      description: "Farewell dinner and celebration of your coastal adventure.",
      distance: "Local exploration"
    },
    {
      day: 10,
      title: "Departure",
      description: "Breakfast and transfer to San Diego airport. End of services.",
      distance: "Departure day"
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1465379944081-7f47de8d74ac",
    "https://images.unsplash.com/photo-1518126983606-c3b6e3e9a34a",
    "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1465379944081-7f47de8d74ac')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Coastal Expedition</h1>
            <p className="text-xl md:text-2xl mb-8">The Iconic Pacific Coast Highway</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Experience California's Pacific Coast</h2>
              <p className="text-lg text-motoGray mb-6">
                Experience the iconic Pacific Coast Highway with its breathtaking ocean views, charming coastal towns, and winding seaside roads. Our 10-day Coastal Expedition takes you along the legendary Pacific Coast Highway from San Francisco to San Diego.
              </p>
              <p className="text-lg text-motoGray mb-6">
                From the dramatic cliffs of Big Sur to the sunny beaches of Southern California, this trip offers the perfect blend of riding experiences for motorcycle enthusiasts who appreciate scenic beauty and coastal charm. Explore charming towns, visit historic landmarks like Hearst Castle, and ride one of the world's most beautiful coastal routes.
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
              <h2 className="mb-4">10-Day Itinerary</h2>
              <p className="text-lg text-motoGray">
                A carefully planned route along the most scenic sections of the Pacific Coast Highway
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
                Stunning coastal views from the Pacific Coast Highway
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
                          alt={`Coastal Expedition ${index + 1}`}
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
                <h2 className="mb-4">Book Your Coastal Expedition</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 10-day coastal journey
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
                        <span>10 Days / 9 Nights</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>San Francisco to San Diego</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 8 riders)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">€4,250</span>
                      </div>
                      <p className="text-sm text-motoGray mt-2">€1,750 passenger/pillion</p>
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
                        <span>May 12-21, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>June 16-25, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>September 8-17, 2025</span>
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

export default CoastalExpedition;
