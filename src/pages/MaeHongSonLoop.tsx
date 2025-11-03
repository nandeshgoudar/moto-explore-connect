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

const MaeHongSonLoop = () => {
  const highlights = [
    {
      icon: MapPin,
      title: "1,864 Curves",
      description: "Navigate through lush mountains and valleys of Northern Thailand"
    },
    {
      icon: Users,
      title: "Small Groups",
      description: "Travel in intimate groups of 6-8 riders for personalized experience"
    },
    {
      icon: Clock,
      title: "4-Day Loop",
      description: "Perfect blend of riding and cultural exploration"
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Chiang Mai to Mae Sariang through Doi Inthanon",
      description: "Begin your journey through Thailand's highest peak Doi Inthanon, enjoying stunning mountain scenery and waterfalls before reaching Mae Sariang.",
      distance: "~180km"
    },
    {
      day: 2,
      title: "Mae Sariang to Pai",
      description: "Ride through dense forests, mountain streams, and traditional villages as you navigate the winding roads from Mae Sariang to the artistic mountain town of Pai.",
      distance: "~150km"
    },
    {
      day: 3,
      title: "Rest Day in Pai",
      description: "Enjoy a full day exploring the laid-back town of Pai. Visit hot springs, waterfalls, canyons, and immerse yourself in the town's artistic atmosphere.",
      distance: "Local exploration"
    },
    {
      day: 4,
      title: "Pai to Chiang Mai",
      description: "Complete the loop back to Chiang Mai, riding through 762 curves and mountain passes, with a final celebration in Chiang Mai.",
      distance: "~135km"
    }
  ];

  const galleryImages = [
    "/lovable-uploads/6cd1a378-9a3e-4e12-8dcd-2bc9475ca129.png",
    "/lovable-uploads/21600869-53d3-4cd6-b853-76c9b378d567.png",
    "/lovable-uploads/acbb138b-6c0f-4f8b-b6bb-e2064d840555.png",
    "/lovable-uploads/b89685d5-ac92-4817-bbde-c7c90730b1a5.png",
    "/lovable-uploads/abd471a9-d958-4a7e-a447-57f7e903f6c9.png",
    "/lovable-uploads/241fa1b2-5862-4211-ba83-93f8daf12620.png"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1528181304800-259b08848526')",
          }}
        >
          <div className="absolute inset-0 bg-motoSlate/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <MotionWrapper>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Mae Hong Son Loop</h1>
            <p className="text-xl md:text-2xl mb-8">The Legendary 600km Mountain Route</p>
          </MotionWrapper>
        </div>
      </section>

      {/* Trip Overview */}
      <section className="section">
        <div className="container-custom">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-6">Journey Through Northern Thailand</h2>
              <p className="text-lg text-motoGray mb-6">
                Experience the legendary 600km mountain route with 1,864 curves through Thailand's northern mountains and valleys. Our 4-day Mae Hong Son Loop adventure takes you through one of the most scenic motorcycle routes in Asia.
              </p>
              <p className="text-lg text-motoGray mb-6">
                This carefully curated route combines challenging mountain roads, breathtaking valley vistas, and authentic cultural experiences in the hill tribe villages along the way. From Doi Inthanon, Thailand's highest peak, to the bohemian mountain town of Pai, this journey offers the perfect blend of adventure and culture.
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
              <h2 className="mb-4">4-Day Itinerary</h2>
              <p className="text-lg text-motoGray">
                A carefully planned route through the best roads Northern Thailand has to offer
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
                Stunning landscapes and cultural highlights from the Mae Hong Son Loop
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
                          alt={`Mae Hong Son Loop ${index + 1}`}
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
                <h2 className="mb-4">Book Your Mae Hong Son Adventure</h2>
                <p className="text-lg text-motoGray">
                  Join us for this incredible 4-day mountain journey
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
                        <span>4 Days / 3 Nights</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>Chiang Mai Loop</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-motoBlue" />
                        <span>Small Group (Max 8 riders)</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Price per person</span>
                        <span className="text-2xl font-bold text-motoBlue">₹70,000</span>
                      </div>
                      <p className="text-sm text-motoGray mt-2">₹30,000 passenger/pillion</p>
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
                        <span>December 18-21, 2025</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>January 10-13, 2026</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-motoLight rounded-lg">
                        <MapPin className="w-5 h-5 text-motoBlue" />
                        <span>February 7-10, 2026</span>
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

export default MaeHongSonLoop;
