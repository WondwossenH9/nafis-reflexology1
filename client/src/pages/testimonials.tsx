import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@shared/schema";

const Testimonials = () => {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating
            ? "text-brand-pink-500 fill-current"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our Clients Say
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from clients who have experienced the healing benefits
              of foot reflexology at Nafis Reflexology
            </p>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-pink-600 mb-2">500+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-pink-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-pink-600 mb-2">98%</div>
              <div className="text-gray-600">Return Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-pink-600 mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-20 bg-gray-200 rounded mb-6"></div>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                      <div>
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials?.map((testimonial) => (
                <Card
                  key={testimonial.id}
                  className="hover:shadow-lg transition-shadow relative"
                >
                  <CardContent className="p-6">
                    <Quote className="h-8 w-8 text-brand-pink-200 mb-4" />
                    
                    <div className="flex mb-4">
                      {renderStars(testimonial.rating)}
                    </div>
                    
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-brand-pink-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-brand-pink-600 font-bold">
                          {testimonial.clientInitials}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {testimonial.clientName}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          {testimonial.clientTitle}
                        </p>
                      </div>
                    </div>
                    
                    {testimonial.featured && (
                      <Badge className="absolute top-4 right-4 bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200">
                        Featured
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && (!testimonials || testimonials.length === 0) && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No testimonials available.</p>
            </div>
          )}
        </div>
      </section>

      {/* Conditions Helped */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Conditions We've Helped With
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our clients have found relief from a wide range of health concerns
              through foot reflexology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { condition: "Chronic Migraines", icon: "🧠", description: "Significant reduction in frequency and intensity" },
              { condition: "Stress & Anxiety", icon: "😌", description: "Deep relaxation and improved mental well-being" },
              { condition: "Back Pain", icon: "🦴", description: "Natural pain relief and improved posture" },
              { condition: "Sleep Issues", icon: "😴", description: "Better sleep quality and duration" },
              { condition: "Digestive Problems", icon: "🌿", description: "Improved digestion and gut health" },
              { condition: "Circulation Issues", icon: "💓", description: "Enhanced blood flow and reduced swelling" },
              { condition: "Pregnancy Discomfort", icon: "🤱", description: "Safe relief during pregnancy" },
              { condition: "Arthritis Pain", icon: "🦴", description: "Reduced inflammation and stiffness" },
              { condition: "High Blood Pressure", icon: "💗", description: "Support for cardiovascular health" },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.condition}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Process */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Journey to Wellness
            </h2>
            <p className="text-xl text-gray-600">
              See what you can expect from your reflexology experience
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-pink-100 rounded-full flex items-center justify-center mr-6">
                <span className="text-brand-pink-600 font-bold">1</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Initial Consultation</h3>
                <p className="text-gray-600 leading-relaxed">
                  We discuss your health history, wellness goals, and any specific concerns you'd like to address through reflexology.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-pink-100 rounded-full flex items-center justify-center mr-6">
                <span className="text-brand-pink-600 font-bold">2</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Personalized Treatment</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your reflexology session is tailored to your specific needs, focusing on the pressure points that will benefit you most.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-pink-100 rounded-full flex items-center justify-center mr-6">
                <span className="text-brand-pink-600 font-bold">3</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Ongoing Support</h3>
                <p className="text-gray-600 leading-relaxed">
                  We provide aftercare guidance and work with you to develop a treatment plan that supports your long-term wellness goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-pink-600 to-brand-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join Our Happy Clients?
          </h2>
          <p className="text-xl text-brand-pink-100 mb-8">
            Experience the healing benefits of foot reflexology for yourself.
            Book your first session today and start your wellness journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button className="bg-white text-brand-pink-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg">
                Book Your Session
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-brand-pink-600 px-8 py-4 rounded-full font-semibold text-lg"
              >
                Ask Questions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
