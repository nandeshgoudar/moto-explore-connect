
import { Bike, Calendar, Mountain, MapPin, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const HaGiangLoop = () => {
  const highlights = [
    {
      title: "Dramatic Karst Landscapes",
      description: "Ride through UNESCO World Heritage geopark with towering limestone peaks and deep valleys",
      icon: <Mountain className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Cultural Immersion",
      description: "Experience the rich culture of ethnic minorities including Hmong, Tay, and Nung communities",
      icon: <Globe className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Challenging Routes",
      description: "Navigate thrilling mountain passes including Ma Pi Leng Pass, one of Vietnam's most dangerous roads",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Border Experience",
      description: "Ride to the northernmost point of Vietnam at Lung Cu flagpole near the Chinese border",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Small Group Adventure",
      description: "Travel in intimate groups of 6-8 riders for personalized attention and authentic experiences",
      icon: <Users className="text-motoBlue w-6 h-6" />
    }
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "Hanoi to Ha Giang City",
      description: "Travel from Hanoi to Ha Giang City (300km by support vehicle). Bike fitting, safety briefing, and overnight in Ha Giang City."
    },
    {
      day: "Day 2",
      title: "Ha Giang to Quan Ba",
      description: "Begin the loop riding through Quan Ba's famous 'Fairy Bosom Hills' and Heaven's Gate. Experience stunning mountain views and ethnic villages."
    },
    {
      day: "Day 3",
      title: "Quan Ba to Dong Van",
      description: "Ride to Dong Van via the dramatic Quan Ba Pass. Explore Dong Van Karst Plateau and visit local markets in this UNESCO Geopark."
    },
    {
      day: "Day 4",
      title: "Dong Van to Meo Vac",
      description: "Conquer the legendary Ma Pi Leng Pass with breathtaking views of Nho Que River. Continue to Meo Vac through winding mountain roads."
    },
    {
      day: "Day 5",
      title: "Meo Vac to Ha Giang",
      description: "Complete the loop returning to Ha Giang City via different scenic routes. Farewell dinner and overnight in Ha Giang."
    },
    {
      day: "Day 6",
      title: "Return to Hanoi",
      description: "Return to Hanoi by support vehicle. Trip concludes with drop-off at your hotel or airport."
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

      {/* Overview Section */}
      <section className="py-20 bg-white" id="overview">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Vietnam's Ultimate Ride</span>
              <h2 className="mt-2 mb-6">Trip Overview</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper direction="left" delay={200}>
              <div>
                <p className="text-lg mb-6">
                  The Ha Giang Loop is considered one of the world's most spectacular motorcycle routes, taking you through Vietnam's stunning northern mountains, UNESCO World Heritage geoparks, and remote ethnic minority villages.
                </p>
                <p className="text-lg mb-6">
                  This challenging 6-day adventure combines technical riding through dramatic mountain passes with cultural immersion in one of Vietnam's most remote and beautiful regions.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>450 kilometers of mountain roads</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>5 nights accommodation included</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Support vehicle for luggage</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Breakfast, dinner, and all permits included</span>
                  </li>
                </ul>
              </div>
            </MotionWrapper>
            
            <MotionWrapper direction="right" delay={300}>
              <div className="rounded-xl overflow-hidden shadow-lg h-full">
                <img 
                  src="https://images.unsplash.com/photo-1482938289607-e9573fc25ebb" 
                  alt="Ha Giang mountains" 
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
                Our carefully planned route takes you through the most spectacular sections of the Ha Giang Loop.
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
                        src="/assests/ha_giang_1.JPG"
                        alt="Ha Giang Loop motorcycle adventure"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/assests/ha_giang_2.WEBP"
                        alt="Ha Giang mountain roads"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/assests/ha_giang_3.WEBP"
                        alt="Ha Giang scenic views"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/assests/ha_giang_4.JPG"
                        alt="Ha Giang karst landscapes"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="https://images.unsplash.com/photo-1501854140801-50d01698950b"
                        alt="Ha Giang mountain vista"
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
                        alt="Mountain river Ha Giang"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="https://images.unsplash.com/photo-1469474968028-56623f02e42e"
                        alt="Ha Giang landscape"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff"
                        alt="Rocky mountain landscape"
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
              <h2 className="mt-2 mb-6">Book Your Ha Giang Adventure</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Spaces are limited to ensure a quality experience. Reserve your spot now for this unforgettable motorcycle journey through Vietnam's most spectacular region.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="max-w-2xl mx-auto bg-motoLight p-8 rounded-xl shadow-md">
            <MotionWrapper>
              <h3 className="text-xl font-semibold mb-6">Trip Details</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="font-medium mb-1">Price:</p>
                  <p className="text-2xl font-bold text-motoBlue">₹40,000 per rider</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Duration:</p>
                  <p className="text-xl">6 days, 5 nights</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Group Size:</p>
                  <p className="text-xl">6-8 riders</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Difficulty:</p>
                  <p className="text-xl">Intermediate</p>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-4">Upcoming Dates</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>November 10-15, 2025</span>
                  <span className="text-motoBlue font-medium">4 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>December 5-10, 2025</span>
                  <span className="text-motoBlue font-medium">6 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>January 15-20, 2026</span>
                  <span className="text-motoBlue font-medium">8 spots left</span>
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

export default HaGiangLoop;
