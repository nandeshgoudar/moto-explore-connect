
import { Bike, Calendar, Mountain, MapPin, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const GoldenTriangle = () => {
  const highlights = [
    {
      title: "Three Nations Experience",
      description: "Ride through the famous Golden Triangle where Thailand, Laos, and Myanmar meet",
      icon: <Globe className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Cultural Immersion",
      description: "Experience local traditions, cuisine, and interact with hill tribe communities",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Expert Local Guides",
      description: "Ride with knowledgeable guides who understand the region's history and culture",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Relaxed Pace",
      description: "Enjoy a comfortable riding schedule with time to explore landmarks and villages",
      icon: <Calendar className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for a personalized and authentic experience",
      icon: <Users className="text-motoBlue w-6 h-6" />
    }
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "Chiang Mai to Mae Sai",
      description: "Begin your journey from Chiang Mai, visiting the White Temple before riding to Mae Sai on the Myanmar border. Explore local markets and enjoy authentic northern Thai cuisine."
    },
    {
      day: "Day 2",
      title: "Golden Triangle and Return to Chiang Mai",
      description: "Ride to the actual Golden Triangle point where the three countries meet. Visit the Opium Museum, take a short boat ride on the Mekong River, and return to Chiang Mai with stops at hill tribe villages along the way."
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e')" }}
        ></div>
        <div className="container-custom relative z-20 text-white">
          <MotionWrapper direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Golden Triangle</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">Explore the famous Golden Triangle where Thailand, Laos, and Myanmar meet in this cultural and scenic adventure.</p>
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
              <span className="text-motoBlue font-medium">A Cultural Journey</span>
              <h2 className="mt-2 mb-6">Trip Overview</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper direction="left" delay={200}>
              <div>
                <p className="text-lg mb-6">
                  Our 2-day Golden Triangle adventure takes you from Chiang Mai to the historic meeting point of Thailand, Laos, and Myanmar, offering a perfect blend of cultural experiences and scenic riding.
                </p>
                <p className="text-lg mb-6">
                  This compact but comprehensive trip allows you to experience the unique heritage of the Golden Triangle region, its fascinating history, and the diverse cultures that call it home.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>300 kilometers of diverse terrain</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>1 night in premium accommodation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Support vehicle for luggage</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Breakfast and dinner included</span>
                  </li>
                </ul>
              </div>
            </MotionWrapper>
            
            <MotionWrapper direction="right" delay={300}>
              <div className="rounded-xl overflow-hidden shadow-lg h-full">
                <img 
                  src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" 
                  alt="Golden Triangle" 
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
                Our carefully planned route takes you through the historic Golden Triangle region.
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
                        src="/lovable-uploads/27e598cc-1b33-4dcb-b507-515c694e96c8.png" 
                        alt="Solo rider at Golden Triangle landmark" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="/lovable-uploads/c0d0c9a5-81af-4a4e-a685-b6b3d0003517.png" 
                        alt="Beautiful White Temple architecture with reflection pool" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="/lovable-uploads/acbb138b-6c0f-4f8b-b6bb-e2064d840555.png" 
                        alt="Group of riders posing at the famous White Temple in Chiang Rai" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="/lovable-uploads/79d9fb7a-5d78-44d9-96cf-6bc873b7cb93.png" 
                        alt="Group of riders with motorcycles at Thailand's highest spot" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="/lovable-uploads/6db7f27c-4660-4b6e-ac55-f442d05ae4c5.png" 
                        alt="Adventure riders at motorcycle rental shop in Thailand" 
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
              <h2 className="mt-2 mb-6">Book Your Golden Triangle Adventure</h2>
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
                  <p className="text-2xl font-bold text-motoBlue">₹40,000 per rider</p>
                  <p className="text-sm text-motoGray mt-1">₹20,000 passenger/pillion</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Duration:</p>
                  <p className="text-xl">2 days, 1 night</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Group Size:</p>
                  <p className="text-xl">6-8 riders</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Difficulty:</p>
                  <p className="text-xl">Easy</p>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-4">Upcoming Dates</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>December 12-13, 2025</span>
                  <span className="text-motoBlue font-medium">6 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>January 16-17, 2026</span>
                  <span className="text-motoBlue font-medium">8 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>January 30-31, 2026</span>
                  <span className="text-motoBlue font-medium">7 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>February 13-14, 2026</span>
                  <span className="text-motoBlue font-medium">8 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>February 27-28, 2026</span>
                  <span className="text-motoBlue font-medium">6 spots left</span>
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

export default GoldenTriangle;
