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

const HaGiangLoop = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "UNESCO Geopark",
      description: "Explore dramatic karst landscapes and towering limestone peaks"
    },
    {
      icon: Users,
      title: "Cultural Immersion",
      description: "Experience ethnic minority villages including Hmong, Tay, and Nung communities"
    },
    {
      icon: Clock,
      title: "6-Day Adventure",
      description: "Perfect blend of challenging riding and cultural exploration"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Hanoi to Ha Giang City",
      description: "Travel from Hanoi to Ha Giang City (300km by support vehicle). Bike fitting, safety briefing, and overnight in Ha Giang City.",
      distance: "~300km (by support vehicle)"
    },
    {
      day: 2,
      title: "Ha Giang to Quan Ba",
      description: "Begin the loop riding through Quan Ba's famous 'Fairy Bosom Hills' and Heaven's Gate. Experience stunning mountain views and ethnic villages.",
      distance: "~45km"
    },
    {
      day: 3,
      title: "Quan Ba to Dong Van",
      description: "Ride to Dong Van via the dramatic Quan Ba Pass. Explore Dong Van Karst Plateau and visit local markets in this UNESCO Geopark.",
      distance: "~150km"
    },
    {
      day: 4,
      title: "Dong Van to Meo Vac",
      description: "Conquer the legendary Ma Pi Leng Pass with breathtaking views of Nho Que River. Continue to Meo Vac through winding mountain roads.",
      distance: "~23km"
    },
    {
      day: 5,
      title: "Meo Vac to Ha Giang",
      description: "Complete the loop returning to Ha Giang City via different scenic routes. Farewell dinner and overnight in Ha Giang.",
      distance: "~220km"
    },
    {
      day: 6,
      title: "Return to Hanoi",
      description: "Return to Hanoi by support vehicle. Trip concludes with drop-off at your hotel or airport.",
      distance: "~300km (by support vehicle)"
    }
  ];

  const galleryImages = [
    "/assests/ha_giang_1.JPG",
    "/assests/ha_giang_2.WEBP",
    "/assests/ha_giang_3.WEBP",
    "/assests/ha_giang_4.JPG",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b",
    "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    "https://images.unsplash.com/photo-1426604966848-d7adac402bff"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-motoSlate/70 to-motoSlate/30 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assests/ha_giang_overview.JPG')" }}
        ></div>
        <div className="container-custom relative z-20 text-white">
          <MotionWrapper direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Ha Giang Loop</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">Conquer Vietnam's most spectacular mountain loop through dramatic karst landscapes and ethnic minority villages.</p>
            <a href="#booking" className="btn-primary">
              Book Your Adventure
            </a>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Conquer the Ha Giang Loop</h2>
              <p className="text-lg text-motoGray mb-6">
                The Ha Giang Loop is considered one of the world's most spectacular motorcycle routes, taking you through Vietnam's stunning northern mountains, UNESCO World Heritage geoparks, and remote ethnic minority villages.
              </p>
              <p className="text-lg text-motoGray mb-6">
                This challenging 6-day adventure combines technical riding through dramatic mountain passes with cultural immersion in one of Vietnam's most remote and beautiful regions. Navigate thrilling routes including the legendary Ma Pi Leng Pass, one of Vietnam's most dangerous and scenic roads.
              </p>
              <p className="text-lg text-motoGray">
                <strong>What's Included:</strong> The tour price covers big bikes, fuel, accommodation, and all permits. Food is not included, giving riders the flexibility to choose meals based on their appetite and preferences throughout the journey.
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
                Stunning landscapes and cultural highlights from the Ha Giang Loop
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
                          alt={`Ha Giang Loop ${index + 1}`}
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
                <h2 className="mb-4">Book Your Ha Giang Adventure</h2>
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
                        <span>Ha Giang Loop (Hanoi Start/End)</span>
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
                        <span>November 10-15, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>December 5-10, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>January 15-20, 2026</span>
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

export default HaGiangLoop;
