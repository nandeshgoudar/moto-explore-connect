
import { Bike, Calendar, Mountain, MapPin, Users, Anchor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const CoastalExpedition = () => {
  const highlights = [
    {
      title: "Stunning Coastlines",
      description: "Experience the dramatic beauty of the Pacific Coast with endless ocean views",
      icon: <Anchor className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Expert Guides",
      description: "Ride with experienced local guides who know all the secret viewpoints and local gems",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for a personalized and safe experience",
      icon: <Users className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Premium Accommodations",
      description: "Stay in carefully selected oceanfront hotels and boutique coastal lodges",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Flexible Dates",
      description: "Multiple departure dates from April to October to enjoy the best coastal weather",
      icon: <Calendar className="text-motoBlue w-6 h-6" />
    }
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "Arrival in San Francisco",
      description: "Welcome dinner and trip briefing at our boutique hotel overlooking the Bay. Meet your guides and fellow riders."
    },
    {
      day: "Day 2",
      title: "San Francisco to Monterey",
      description: "Begin your coastal journey south along Highway 1, stopping at Half Moon Bay and Santa Cruz."
    },
    {
      day: "Day 3",
      title: "Monterey to Big Sur",
      description: "Experience the legendary Big Sur coastline with dramatic cliffs and stunning ocean vistas."
    },
    {
      day: "Day 4",
      title: "Big Sur to San Luis Obispo",
      description: "Continue south visiting Hearst Castle and enjoying the rugged central California coast."
    },
    {
      day: "Day 5",
      title: "San Luis Obispo to Santa Barbara",
      description: "Explore charming coastal towns and beautiful beaches as you approach Santa Barbara."
    },
    {
      day: "Day 6",
      title: "Santa Barbara to Malibu",
      description: "Ride through scenic Malibu with its famous beaches and coastal mountains."
    },
    {
      day: "Day 7",
      title: "Rest day in Malibu",
      description: "Relax on the beach, explore local attractions, or take an optional short ride in the Santa Monica mountains."
    },
    {
      day: "Day 8",
      title: "Malibu to San Diego",
      description: "Complete your Pacific Coast journey through Los Angeles and Orange County to San Diego."
    },
    {
      day: "Day 9",
      title: "San Diego",
      description: "Farewell dinner and celebration of your coastal adventure."
    },
    {
      day: "Day 10",
      title: "Departure",
      description: "Breakfast and transfer to San Diego airport. End of services."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-motoSlate/70 to-motoSlate/30 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465379944081-7f47de8d74ac')" }}
        ></div>
        <div className="container-custom relative z-20 text-white">
          <MotionWrapper direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Coastal Expedition</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">Experience the iconic Pacific Coast Highway with its breathtaking ocean views, charming coastal towns, and winding seaside roads.</p>
            <a href="#booking" className="btn-primary">
              Book Your Adventure
            </a>
          </MotionWrapper>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white" id="overview">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">The Ultimate Coastal Experience</span>
              <h2 className="mt-2 mb-6">Trip Overview</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper direction="left" delay={200}>
              <div>
                <p className="text-lg mb-6">
                  Our 10-day Coastal Expedition takes you along the legendary Pacific Coast Highway from San Francisco to San Diego. This carefully curated route combines relaxed coastal riding, breathtaking ocean views, and luxury accommodations.
                </p>
                <p className="text-lg mb-6">
                  From the dramatic cliffs of Big Sur to the sunny beaches of Southern California, this trip offers the perfect blend of riding experiences for motorcycle enthusiasts who appreciate scenic beauty and coastal charm.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>600 miles of iconic Pacific coastline</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>9 nights in premium oceanfront hotels</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Support vehicle for luggage transfer</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Welcome and farewell dinners included</span>
                  </li>
                </ul>
              </div>
            </MotionWrapper>
            
            <MotionWrapper direction="right" delay={300}>
              <div className="rounded-xl overflow-hidden shadow-lg h-full">
                <img 
                  src="https://images.unsplash.com/photo-1518126983606-c3b6e3e9a34a" 
                  alt="Pacific Coast Highway" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-motoLight">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">What Makes This Trip Special</span>
              <h2 className="mt-2 mb-6">Trip Highlights</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <MotionWrapper key={highlight.title} delay={index * 100} direction="up">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-4 bg-motoLight inline-block p-3 rounded-lg">
                      {highlight.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{highlight.title}</h3>
                    <p className="text-motoGray">{highlight.description}</p>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary Section */}
      <section className="py-20 bg-white" id="itinerary">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Day by Day</span>
              <h2 className="mt-2 mb-6">Trip Itinerary</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Our carefully planned route takes you along the most scenic sections of the Pacific Coast Highway.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="max-w-4xl mx-auto">
            {itinerary.map((day, index) => (
              <MotionWrapper key={day.day} delay={index * 100}>
                <div className="mb-8 border-l-4 border-motoBlue pl-6 py-2">
                  <h3 className="text-motoBlue font-bold text-lg">{day.day}: {day.title}</h3>
                  <p className="text-motoGray mt-2">{day.description}</p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-motoLight">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Visual Journey</span>
              <h2 className="mt-2 mb-6">Trip Gallery</h2>
            </div>
          </MotionWrapper>
          
          <MotionWrapper>
            <Carousel className="max-w-5xl mx-auto">
              <CarouselContent>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1465379944081-7f47de8d74ac" 
                        alt="Pacific Coast Highway" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1518126983606-c3b6e3e9a34a" 
                        alt="Coastal view" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a" 
                        alt="Beach sunset" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </MotionWrapper>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-white" id="booking">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Reserve Your Spot</span>
              <h2 className="mt-2 mb-6">Book Your Coastal Expedition</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Spaces are limited to ensure a quality experience. Reserve your spot now for this unforgettable motorcycle journey.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="max-w-2xl mx-auto bg-motoLight p-8 rounded-xl shadow-md">
            <MotionWrapper>
              <h3 className="text-xl font-semibold mb-6">Trip Details</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="font-medium mb-1">Price:</p>
                  <p className="text-2xl font-bold text-motoBlue">€4,250 per rider</p>
                  <p className="text-sm text-motoGray mt-1">€1,750 passenger/pillion</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Duration:</p>
                  <p className="text-xl">10 days, 9 nights</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Group Size:</p>
                  <p className="text-xl">6-8 riders</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Difficulty:</p>
                  <p className="text-xl">Easy to Intermediate</p>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-4">Upcoming Dates</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>May 12-21, 2024</span>
                  <span className="text-motoBlue font-medium">3 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>June 16-25, 2024</span>
                  <span className="text-motoBlue font-medium">5 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>September 8-17, 2024</span>
                  <span className="text-motoBlue font-medium">7 spots left</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-motoBlue hover:bg-motoBlue/90 text-white">
                  Book Now
                </Button>
                <Button variant="outline">
                  Request Information
                </Button>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default CoastalExpedition;
