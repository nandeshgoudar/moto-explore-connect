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

const AlpsRide = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "Iconic Mountain Passes",
      description: "Wind through Stelvio, Grossglockner, and Col du Galibier"
    },
    {
      icon: Users,
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for personalized experience"
    },
    {
      icon: Clock,
      title: "10-Day Journey",
      description: "Perfect blend of riding through three countries"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Arrival in Zurich",
      description: "Welcome dinner and trip briefing at our premium hotel in Zurich. Meet your guides and fellow riders.",
      distance: "Arrival day"
    },
    {
      day: 2,
      title: "Zurich to Andermatt",
      description: "Begin your Alpine adventure through the Swiss countryside, conquering the legendary Susten Pass.",
      distance: "~150km"
    },
    {
      day: 3,
      title: "Andermatt to Bormio",
      description: "Cross into Italy via the iconic Stelvio Pass with its 48 hairpin turns and breathtaking views.",
      distance: "~180km"
    },
    {
      day: 4,
      title: "Bormio Loop",
      description: "Explore the beautiful Gavia Pass and Mortirolo Pass on a day loop from our base in Bormio.",
      distance: "~120km"
    },
    {
      day: 5,
      title: "Bormio to Cortina",
      description: "Ride east through the Dolomites, experiencing some of the most dramatic mountain scenery in Europe.",
      distance: "~220km"
    },
    {
      day: 6,
      title: "Cortina to Salzburg",
      description: "Head north into Austria via the magnificent Grossglockner High Alpine Road.",
      distance: "~310km"
    },
    {
      day: 7,
      title: "Rest day in Salzburg",
      description: "Explore the beautiful city of Salzburg or take an optional ride through the surrounding countryside.",
      distance: "Local exploration"
    },
    {
      day: 8,
      title: "Salzburg to Interlaken",
      description: "Return to Switzerland through stunning Alpine valleys and passes.",
      distance: "~420km"
    },
    {
      day: 9,
      title: "Interlaken to Zurich",
      description: "Complete your journey with a final breathtaking ride through central Switzerland. Farewell dinner.",
      distance: "~130km"
    },
    {
      day: 10,
      title: "Departure",
      description: "Breakfast and transfer to Zurich airport. End of services.",
      distance: "Departure day"
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1458668383970-8ddd3927deed",
    "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1458668383970-8ddd3927deed')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Alpine Adventure</h1>
            <p className="text-xl md:text-2xl mb-8">Swiss Alps, Italian Dolomites, and Austrian Highlands</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Journey Through Three Countries</h2>
              <p className="text-lg text-motoGray mb-6">
                Experience the ultimate motorcycle journey through the breathtaking Swiss Alps, Italian Dolomites, and Austrian highlands. Our 10-day Alpine Adventure takes you through three countries and some of Europe's most spectacular mountain passes.
              </p>
              <p className="text-lg text-motoGray mb-6">
                From the technical hairpins of Stelvio Pass to the sweeping curves of the Grossglockner High Alpine Road, this trip offers the perfect blend of riding experiences for the passionate motorcyclist. Combine challenging rides, breathtaking scenery, and luxurious accommodations throughout the Alps.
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
                A carefully planned route through the best roads the Alps have to offer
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
                Stunning landscapes from the Alpine adventure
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
                          alt={`Alpine Adventure ${index + 1}`}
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
                <h2 className="mb-4">Book Your Alpine Adventure</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 10-day mountain journey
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
                        <span>Zurich to Zurich (3 Countries)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 8 riders)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">€4,950</span>
                      </div>
                      <p className="text-sm text-motoGray mt-2">€1,950 passenger/pillion</p>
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
                        <span>June 10-19, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>July 15-24, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>August 5-14, 2025</span>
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

export default AlpsRide;
