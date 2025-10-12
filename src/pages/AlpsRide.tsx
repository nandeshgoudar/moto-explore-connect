
import { Bike, Calendar, Mountain, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const AlpsRide = () => {
  const highlights = [
    {
      title: "Spectacular Routes",
      description: "Wind through iconic mountain passes including Stelvio, Grossglockner, and Col du Galibier",
      icon: <Mountain className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Expert Guides",
      description: "Ride with experienced local guides who know every twist and turn of the Alpine roads",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for a personalized and safe experience",
      icon: <Users className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Premium Accommodations",
      description: "Stay in carefully selected boutique hotels with secure motorcycle parking",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Flexible Dates",
      description: "Multiple departure dates from May to September to catch the best riding conditions",
      icon: <Calendar className="text-motoBlue w-6 h-6" />
    }
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "Arrival in Zurich",
      description: "Welcome dinner and trip briefing at our premium hotel in Zurich. Meet your guides and fellow riders."
    },
    {
      day: "Day 2",
      title: "Zurich to Andermatt",
      description: "Begin your Alpine adventure through the Swiss countryside, conquering the legendary Susten Pass."
    },
    {
      day: "Day 3",
      title: "Andermatt to Bormio",
      description: "Cross into Italy via the iconic Stelvio Pass with its 48 hairpin turns and breathtaking views."
    },
    {
      day: "Day 4",
      title: "Bormio Loop",
      description: "Explore the beautiful Gavia Pass and Mortirolo Pass on a day loop from our base in Bormio."
    },
    {
      day: "Day 5",
      title: "Bormio to Cortina",
      description: "Ride east through the Dolomites, experiencing some of the most dramatic mountain scenery in Europe."
    },
    {
      day: "Day 6",
      title: "Cortina to Salzburg",
      description: "Head north into Austria via the magnificent Grossglockner High Alpine Road."
    },
    {
      day: "Day 7",
      title: "Rest day in Salzburg",
      description: "Explore the beautiful city of Salzburg or take an optional ride through the surrounding countryside."
    },
    {
      day: "Day 8",
      title: "Salzburg to Interlaken",
      description: "Return to Switzerland through stunning Alpine valleys and passes."
    },
    {
      day: "Day 9",
      title: "Interlaken to Zurich",
      description: "Complete your journey with a final breathtaking ride through central Switzerland. Farewell dinner."
    },
    {
      day: "Day 10",
      title: "Departure",
      description: "Breakfast and transfer to Zurich airport. End of services."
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1458668383970-8ddd3927deed')" }}
        ></div>
        <div className="container-custom relative z-20 text-white">
          <MotionWrapper direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Alpine Adventure</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">Experience the ultimate motorcycle journey through the breathtaking Swiss Alps, Italian Dolomites, and Austrian highlands.</p>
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
              <span className="text-motoBlue font-medium">The Ultimate Alpine Experience</span>
              <h2 className="mt-2 mb-6">Trip Overview</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper direction="left" delay={200}>
              <div>
                <p className="text-lg mb-6">
                  Our 10-day Alpine Adventure takes you through three countries and some of Europe's most spectacular mountain passes. This carefully curated route combines challenging rides, breathtaking scenery, and luxurious accommodations.
                </p>
                <p className="text-lg mb-6">
                  From the technical hairpins of Stelvio Pass to the sweeping curves of the Grossglockner High Alpine Road, this trip offers the perfect blend of riding experiences for the passionate motorcyclist.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>1,500 kilometers of the finest Alpine roads</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>9 nights in premium hotels with breakfast and dinner</span>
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
                  src="https://images.unsplash.com/photo-1482938289607-e9573fc25ebb" 
                  alt="Motorcycle in the Alps" 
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
                Our carefully planned route takes you through the best roads and scenery the Alps have to offer.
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
                        src="https://images.unsplash.com/photo-1458668383970-8ddd3927deed" 
                        alt="Alpine road" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1482938289607-e9573fc25ebb" 
                        alt="Alpine river" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05" 
                        alt="Foggy mountain summit" 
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
              <h2 className="mt-2 mb-6">Book Your Alpine Adventure</h2>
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
                  <p className="text-2xl font-bold text-motoBlue">€4,950 per rider</p>
                  <p className="text-sm text-motoGray mt-1">€1,950 passenger/pillion</p>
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
                  <p className="text-xl">Intermediate to Advanced</p>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-4">Upcoming Dates</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>June 10-19, 2024</span>
                  <span className="text-motoBlue font-medium">4 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>July 15-24, 2024</span>
                  <span className="text-motoBlue font-medium">6 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>August 5-14, 2024</span>
                  <span className="text-motoBlue font-medium">5 spots left</span>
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

export default AlpsRide;
