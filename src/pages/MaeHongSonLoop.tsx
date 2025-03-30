import { Bike, Calendar, Mountain, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const MaeHongSonLoop = () => {
  const highlights = [
    {
      title: "Mountain Paradise",
      description: "Navigate 1,864 curves through lush mountains and valleys of Northern Thailand",
      icon: <Mountain className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Expert Guides",
      description: "Ride with experienced guides who know every scenic viewpoint and hidden gem along the route",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for a personalized and safe experience",
      icon: <Users className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Authentic Accommodations",
      description: "Stay in carefully selected boutique hotels and traditional lodges",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Year-Round Trips",
      description: "Multiple departure dates throughout the year, with the best conditions from November to February",
      icon: <Calendar className="text-motoBlue w-6 h-6" />
    }
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "Chiang Mai to Mae Sariang through Doi Inthanon",
      description: "Begin your journey through Thailand's highest peak Doi Inthanon, enjoying stunning mountain scenery and waterfalls before reaching Mae Sariang."
    },
    {
      day: "Day 2",
      title: "Mae Sariang to Pai",
      description: "Ride through dense forests, mountain streams, and traditional villages as you navigate the winding roads from Mae Sariang to the artistic mountain town of Pai."
    },
    {
      day: "Day 3",
      title: "Rest Day in Pai",
      description: "Enjoy a full day exploring the laid-back town of Pai. Visit hot springs, waterfalls, canyons, and immerse yourself in the town's artistic atmosphere."
    },
    {
      day: "Day 4",
      title: "Pai to Chiang Mai",
      description: "Complete the loop back to Chiang Mai, riding through 762 curves and mountain passes, with a final celebration in Chiang Mai."
    }
  ];

  const inclusions = [
    {
      title: "Motorcycle Rental",
      description: "Your choice of well-maintained Honda CB500X, Royal Enfield Himalayan, or Kawasaki Versys 650 motorcycle for the entire trip.",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Fuel",
      description: "All fuel costs covered throughout the journey, so you can focus on enjoying the ride without worrying about expenses.",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Accommodation",
      description: "3 nights in carefully selected boutique hotels and traditional Thai lodges, including breakfast.",
      icon: <Users className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Attraction Fees",
      description: "Entry fees to national parks, viewpoints, and cultural attractions along the route are all included.",
      icon: <Calendar className="text-motoBlue w-6 h-6" />
    }
  ];

  const motorcycles = [
    {
      name: "Honda CB500X",
      type: "Adventure",
      engineSize: "471cc",
      experience: "Intermediate",
      description: "A versatile adventure bike with comfortable ergonomics for long-distance touring and enough power for mountain roads.",
      imageUrl: "https://images.unsplash.com/photo-1558981852-426c6c22a060"
    },
    {
      name: "Royal Enfield Himalayan",
      type: "Adventure",
      engineSize: "411cc",
      experience: "Beginner-Intermediate",
      description: "A rugged and reliable adventure motorcycle designed for rough terrain with a comfortable upright riding position.",
      imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9c76abbab"
    },
    {
      name: "Kawasaki Versys 650",
      type: "Sport Touring",
      engineSize: "649cc",
      experience: "Intermediate-Advanced",
      description: "A powerful sport-touring motorcycle offering excellent handling on twisty mountain roads with ample power for two-up riding.",
      imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87"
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1528181304800-259b08848526')" }}
        ></div>
        <div className="container-custom relative z-20 text-white">
          <MotionWrapper direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Mae Hong Son Loop</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">Experience the legendary 600km mountain route with 1,864 curves through Thailand's northern mountains and valleys.</p>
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
              <span className="text-motoBlue font-medium">The Ultimate Northern Thailand Experience</span>
              <h2 className="mt-2 mb-6">Trip Overview</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper direction="left" delay={200}>
              <div>
                <p className="text-lg mb-6">
                  Our 4-day Mae Hong Son Loop adventure takes you through one of the most scenic motorcycle routes in Asia, featuring 1,864 curves through the mountains of Northern Thailand.
                </p>
                <p className="text-lg mb-6">
                  This carefully curated route combines challenging mountain roads, breathtaking valley vistas, and authentic cultural experiences in the hill tribe villages along the way.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>600 kilometers of perfect mountain roads</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>3 nights in boutique accommodations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Support vehicle for luggage transfer</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>Welcome dinner included</span>
                  </li>
                </ul>
              </div>
            </MotionWrapper>
            
            <MotionWrapper direction="right" delay={300}>
              <div className="rounded-xl overflow-hidden shadow-lg h-full">
                <img 
                  src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86" 
                  alt="Mae Hong Son Loop" 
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

      {/* Motorcycles Section */}
      <section className="py-20 bg-white" id="motorcycles">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Choose Your Ride</span>
              <h2 className="mt-2 mb-6">Available Motorcycles</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Select from our fleet of well-maintained motorcycles, each chosen for their reliability and suitability for the challenging mountain roads.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {motorcycles.map((motorcycle, index) => (
              <MotionWrapper key={motorcycle.name} delay={index * 100} direction="up">
                <Card className="h-full hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={motorcycle.imageUrl} 
                      alt={motorcycle.name} 
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{motorcycle.name}</h3>
                    
                    <div className="mb-4">
                      <Table>
                        <TableBody>
                          <TableRow>
                            <TableCell className="py-2 px-0 font-medium">Type</TableCell>
                            <TableCell className="py-2 px-0">{motorcycle.type}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="py-2 px-0 font-medium">Engine</TableCell>
                            <TableCell className="py-2 px-0">{motorcycle.engineSize}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="py-2 px-0 font-medium">Experience</TableCell>
                            <TableCell className="py-2 px-0">{motorcycle.experience}</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                    
                    <p className="text-motoGray">{motorcycle.description}</p>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions Section */}
      <section className="py-20 bg-white" id="inclusions">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">What's Included</span>
              <h2 className="mt-2 mb-6">Trip Inclusions</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Your adventure package has been carefully designed to include everything you need for an unforgettable journey.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {inclusions.map((inclusion, index) => (
              <MotionWrapper key={inclusion.title} delay={index * 100} direction="up">
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-4 bg-motoLight inline-block p-3 rounded-lg">
                      {inclusion.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{inclusion.title}</h3>
                    <p className="text-motoGray">{inclusion.description}</p>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary Section */}
      <section className="py-20 bg-motoLight" id="itinerary">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Day by Day</span>
              <h2 className="mt-2 mb-6">Trip Itinerary</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Our carefully planned route takes you through the best roads and scenery Northern Thailand has to offer.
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
      <section className="py-20 bg-white">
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
                        src="https://images.unsplash.com/photo-1528181304800-259b08848526" 
                        alt="Mountain road curves" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9" 
                        alt="Pine forests of Northern Thailand" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86" 
                        alt="Scenic mountain views" 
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
      <section className="py-20 bg-motoLight" id="booking">
        <div className="container-custom">
          <MotionWrapper>
            <div className="text-center mb-16">
              <span className="text-motoBlue font-medium">Reserve Your Spot</span>
              <h2 className="mt-2 mb-6">Book Your Mae Hong Son Loop Adventure</h2>
              <p className="text-motoGray text-lg max-w-3xl mx-auto">
                Spaces are limited to ensure a quality experience. Reserve your spot now for this unforgettable motorcycle journey.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
            <MotionWrapper>
              <h3 className="text-xl font-semibold mb-6">Trip Details</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="font-medium mb-1">Price:</p>
                  <p className="text-2xl font-bold text-motoBlue">₹70,000 per rider</p>
                  <p className="text-sm text-motoGray mt-1">₹30,000 passenger/pillion</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Duration:</p>
                  <p className="text-xl">4 days, 3 nights</p>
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
                <div className="bg-motoLight p-4 rounded-lg flex justify-between items-center">
                  <span>November 10-13, 2024</span>
                  <span className="text-motoBlue font-medium">4 spots left</span>
                </div>
                <div className="bg-motoLight p-4 rounded-lg flex justify-between items-center">
                  <span>December 15-18, 2024</span>
                  <span className="text-motoBlue font-medium">6 spots left</span>
                </div>
                <div className="bg-motoLight p-4 rounded-lg flex justify-between items-center">
                  <span>January 5-8, 2025</span>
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

export default MaeHongSonLoop;
