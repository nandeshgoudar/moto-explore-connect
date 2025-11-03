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

const DesertOdyssey = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "Sahara Desert",
      description: "Experience the magic of endless dunes and star-filled night skies"
    },
    {
      icon: Users,
      title: "Cultural Immersion",
      description: "Connect with local communities and authentic Moroccan hospitality"
    },
    {
      icon: Clock,
      title: "10-Day Journey",
      description: "Perfect blend of desert, mountains, and ancient cities"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Arrival in Marrakech",
      description: "Welcome dinner and trip briefing at our traditional riad in the Medina. Meet your guides and fellow riders.",
      distance: "Arrival day"
    },
    {
      day: 2,
      title: "Marrakech to Ouarzazate",
      description: "Cross the spectacular High Atlas Mountains via the Tizi n'Tichka pass, stopping at the UNESCO site of Aït Benhaddou.",
      distance: "~190km"
    },
    {
      day: 3,
      title: "Ouarzazate to Merzouga",
      description: "Ride through the Valley of a Thousand Kasbahs toward the edge of the Sahara Desert.",
      distance: "~360km"
    },
    {
      day: 4,
      title: "Merzouga Desert Experience",
      description: "Morning ride on the desert pistes, afternoon camel trek to our luxury desert camp for an unforgettable night under the stars.",
      distance: "Desert exploration"
    },
    {
      day: 5,
      title: "Merzouga to Todra Gorge",
      description: "Depart the desert and ride to the impressive Todra Gorge with its towering canyon walls.",
      distance: "~280km"
    },
    {
      day: 6,
      title: "Todra Gorge to Dades Valley",
      description: "Experience one of Morocco's most spectacular roads through the twisting Dades Gorge.",
      distance: "~110km"
    },
    {
      day: 7,
      title: "Dades Valley to Essaouira",
      description: "A long but rewarding day crossing back over the Atlas Mountains to reach the coastal town of Essaouira.",
      distance: "~350km"
    },
    {
      day: 8,
      title: "Rest day in Essaouira",
      description: "Relax in this charming coastal town, explore the medina, or take an optional short ride along the coast.",
      distance: "Local exploration"
    },
    {
      day: 9,
      title: "Essaouira to Marrakech",
      description: "Complete your journey back to Marrakech via the coastal route. Farewell dinner.",
      distance: "~190km"
    },
    {
      day: 10,
      title: "Departure",
      description: "Breakfast and transfer to Marrakech airport. End of services.",
      distance: "Departure day"
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151",
    "https://images.unsplash.com/photo-1547645890-36a0f3d5cf92",
    "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Desert Odyssey</h1>
            <p className="text-xl md:text-2xl mb-8">Morocco's Deserts, Mountains, and Ancient Cities</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Journey Through Morocco</h2>
              <p className="text-lg text-motoGray mb-6">
                Journey through the mesmerizing landscapes of Morocco's deserts, mountains, and ancient cities on an adventure of a lifetime. Our 10-day Desert Odyssey takes you through the diverse landscapes of Morocco, from the ancient cities and high mountain passes to the endless dunes of the Sahara.
              </p>
              <p className="text-lg text-motoGray mb-6">
                From the winding roads of the Atlas Mountains to the otherworldly experience of the Sahara Desert, this trip offers the perfect blend of adventure, culture, and riding for the passionate motorcyclist. Experience the magic of sleeping under the stars in a luxury desert camp, explore UNESCO World Heritage sites, and ride some of Morocco's most spectacular mountain roads.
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
                A carefully planned route through the most breathtaking landscapes Morocco has to offer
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
                Stunning landscapes from the Moroccan desert and mountains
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
                          alt={`Desert Odyssey ${index + 1}`}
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
                <h2 className="mb-4">Book Your Desert Odyssey</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 10-day Moroccan journey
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
                        <span>Marrakech to Marrakech</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 8 riders)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">€4,650</span>
                      </div>
                      <p className="text-sm text-motoGray mt-2">€1,850 passenger/pillion</p>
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
                        <span>March 15-24, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>October 5-14, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>November 10-19, 2025</span>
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

export default DesertOdyssey;
