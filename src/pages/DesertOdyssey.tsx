
import { Bike, Calendar, Mountain, MapPin, Users, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionWrapper from "../components/MotionWrapper";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const DesertOdyssey = () => {
  const highlights = [
    {
      title: "Sahara Desert",
      description: "Experience the magic of the Sahara Desert with its endless dunes and star-filled night skies",
      icon: <Sun className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Expert Guides",
      description: "Ride with experienced local guides who know the desert's secrets and cultural heritage",
      icon: <Bike className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for a personalized and safe experience",
      icon: <Users className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Authentic Accommodations",
      description: "Stay in traditional riads, luxury desert camps, and boutique hotels",
      icon: <MapPin className="text-motoBlue w-6 h-6" />
    },
    {
      title: "Cultural Immersion",
      description: "Connect with local communities and experience authentic Moroccan hospitality",
      icon: <Calendar className="text-motoBlue w-6 h-6" />
    }
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "Arrival in Marrakech",
      description: "Welcome dinner and trip briefing at our traditional riad in the Medina. Meet your guides and fellow riders."
    },
    {
      day: "Day 2",
      title: "Marrakech to Ouarzazate",
      description: "Cross the spectacular High Atlas Mountains via the Tizi n'Tichka pass, stopping at the UNESCO site of Aït Benhaddou."
    },
    {
      day: "Day 3",
      title: "Ouarzazate to Merzouga",
      description: "Ride through the Valley of a Thousand Kasbahs toward the edge of the Sahara Desert."
    },
    {
      day: "Day 4",
      title: "Merzouga Desert Experience",
      description: "Morning ride on the desert pistes, afternoon camel trek to our luxury desert camp for an unforgettable night under the stars."
    },
    {
      day: "Day 5",
      title: "Merzouga to Todra Gorge",
      description: "Depart the desert and ride to the impressive Todra Gorge with its towering canyon walls."
    },
    {
      day: "Day 6",
      title: "Todra Gorge to Dades Valley",
      description: "Experience one of Morocco's most spectacular roads through the twisting Dades Gorge."
    },
    {
      day: "Day 7",
      title: "Dades Valley to Essaouira",
      description: "A long but rewarding day crossing back over the Atlas Mountains to reach the coastal town of Essaouira."
    },
    {
      day: "Day 8",
      title: "Rest day in Essaouira",
      description: "Relax in this charming coastal town, explore the medina, or take an optional short ride along the coast."
    },
    {
      day: "Day 9",
      title: "Essaouira to Marrakech",
      description: "Complete your journey back to Marrakech via the coastal route. Farewell dinner."
    },
    {
      day: "Day 10",
      title: "Departure",
      description: "Breakfast and transfer to Marrakech airport. End of services."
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151')" }}
        ></div>
        <div className="container-custom relative z-20 text-white">
          <MotionWrapper direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Desert Odyssey</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">Journey through the mesmerizing landscapes of Morocco's deserts, mountains, and ancient cities on an adventure of a lifetime.</p>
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
              <span className="text-motoBlue font-medium">The Ultimate Desert Experience</span>
              <h2 className="mt-2 mb-6">Trip Overview</h2>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper direction="left" delay={200}>
              <div>
                <p className="text-lg mb-6">
                  Our 10-day Desert Odyssey takes you through the diverse landscapes of Morocco, from the ancient cities and high mountain passes to the endless dunes of the Sahara. This carefully curated route combines challenging rides, cultural immersion, and unique accommodations.
                </p>
                <p className="text-lg mb-6">
                  From the winding roads of the Atlas Mountains to the otherworldly experience of the Sahara Desert, this trip offers the perfect blend of adventure, culture, and riding for the passionate motorcyclist.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>1,200 kilometers of diverse Moroccan terrain</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-motoLight text-motoBlue p-1 rounded-full mr-3 mt-1">✓</span>
                    <span>9 nights in authentic riads and luxury camps</span>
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
                  src="https://images.unsplash.com/photo-1547645890-36a0f3d5cf92" 
                  alt="Moroccan Desert" 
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
                Our carefully planned route takes you through the most breathtaking landscapes and cultural experiences Morocco has to offer.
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
                        src="https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151" 
                        alt="Desert landscape" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1547645890-36a0f3d5cf92" 
                        alt="Moroccan mountains" 
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1489749798305-4fea3ae63d43" 
                        alt="Moroccan city" 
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
              <h2 className="mt-2 mb-6">Book Your Desert Odyssey</h2>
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
                  <p className="text-2xl font-bold text-motoBlue">€4,650 per rider</p>
                  <p className="text-sm text-motoGray mt-1">€1,850 passenger/pillion</p>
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
                  <p className="text-xl">Intermediate to Challenging</p>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-4">Upcoming Dates</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>March 15-24, 2024</span>
                  <span className="text-motoBlue font-medium">2 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>October 5-14, 2024</span>
                  <span className="text-motoBlue font-medium">5 spots left</span>
                </div>
                <div className="bg-white p-4 rounded-lg flex justify-between items-center">
                  <span>November 10-19, 2024</span>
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

export default DesertOdyssey;
