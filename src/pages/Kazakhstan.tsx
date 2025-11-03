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

const Kazakhstan = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "Shymbulak Resort",
      description: "Experience premium slopes at Kazakhstan's premier mountain resort"
    },
    {
      icon: Users,
      title: "Expert Instructors",
      description: "Learn from professional snowboarders and improve your skills"
    },
    {
      icon: Clock,
      title: "7-Day Camp",
      description: "Perfect blend of snowboarding, training, and mountain exploration"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Arrival in Almaty",
      description: "Arrive in Almaty and transfer to hotel. Welcome dinner and camp briefing. Meet your instructors and fellow snowboarders. Equipment fitting session.",
      distance: "Arrival day"
    },
    {
      day: 2,
      title: "Skills Assessment at Shymbulak (With Coach)",
      description: "Transfer to Shymbulak Resort. 2-3 hour morning coaching session with skills assessment on beginner and intermediate slopes. Introduction to proper techniques and safety protocols. Rest of the day for independent practice.",
      distance: "2-3 hours coaching + free riding"
    },
    {
      day: 3,
      title: "Intermediate Training (With Coach)",
      description: "2-3 hour coaching session focusing on more challenging terrain. Learn carving techniques, speed control, and freestyle basics. Afternoon free for independent practice and exploration.",
      distance: "2-3 hours coaching + free riding"
    },
    {
      day: 4,
      title: "Advanced Techniques (With Coach)",
      description: "Final 2-3 hour coaching session on advanced slopes and terrain parks. Learn jumps, tricks, and rail slides with safety spotters. Rest of the day for practice and mountain safety discussion.",
      distance: "2-3 hours coaching + free riding"
    },
    {
      day: 5,
      title: "Independent Practice & Exploration",
      description: "Put your new skills to practice! Explore Shymbulak at your own pace. Practice on your favorite runs, try new terrain, and enjoy the mountain with fellow riders.",
      distance: "Full day free riding"
    },
    {
      day: 6,
      title: "Free Riding & Fun Competition",
      description: "Continue practicing independently. Optional friendly camp competition in the afternoon. Evening farewell dinner celebrating your progress.",
      distance: "Full day free riding"
    },
    {
      day: 7,
      title: "Departure",
      description: "Breakfast and transfer to Almaty airport. End of camp with certificates and group photos.",
      distance: "Departure day"
    }
  ];

  const galleryImages = [
    "/lovable-uploads/kazakhstan-1.jpeg",
    "/lovable-uploads/kazakhstan-2.jpeg",
    "/lovable-uploads/kazakhstan-3.jpeg",
    "/lovable-uploads/kazakhstan-4.jpeg",
    "/lovable-uploads/kazakhstan-5.jpeg",
    "/lovable-uploads/kazakhstan-6.jpeg"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1551698618-1dfe5d97d256')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Kazakhstan Snowboarding Camp</h1>
            <p className="text-xl md:text-2xl mb-8">7-Day Winter Adventure at Shymbulak Resort</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Master the Mountains of Kazakhstan</h2>
              <p className="text-lg text-motoGray mb-6">
                Experience world-class snowboarding at Shymbulak Resort in the spectacular Tian Shan Mountains of Kazakhstan. Our 7-day intensive snowboarding camp combines professional instruction, breathtaking alpine terrain, and an unforgettable mountain adventure with accommodation in Almaty.
              </p>
              <p className="text-lg text-motoGray mb-6">
                From beginner-friendly slopes to challenging backcountry terrain, this camp is designed for snowboarders of all levels. Train with expert instructors at Shymbulak, explore pristine powder, and push your limits in one of Central Asia's most stunning winter destinations.
              </p>
              <p className="text-lg text-motoGray">
                <strong>What's Included:</strong> The camp price covers round-trip flights, professional instruction, equipment rental, accommodation in Almaty, lift passes, and all training sessions. Meals and personal equipment purchases are not included, giving you flexibility to choose based on your preferences.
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
              <h2 className="mb-4">7-Day Camp Schedule</h2>
              <p className="text-lg text-motoGray">
                A carefully structured program designed to maximize your snowboarding skills and mountain experience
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
                Stunning views from the Kazakhstan snowboarding camp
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
                          alt={`Kazakhstan Camp ${index + 1}`}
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
                <h2 className="mb-4">Book Your Snowboarding Camp</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 7-day winter adventure
                </p>
              </div>
            </MotionWrapper>

            <div className="grid md:grid-cols-2 gap-8">
              <MotionWrapper delay={200}>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Camp Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-motoBlue" />
                        <span>7 Days / 6 Nights</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>Almaty, Kazakhstan</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 12 participants)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">₹70,000</span>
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
                        <span>January 18-24, 2026</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>February 10-16, 2026</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>March 5-11, 2026</span>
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

export default Kazakhstan;
