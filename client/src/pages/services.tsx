import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, Users, Target } from "lucide-react";
import type { Service, AddOn } from "@/lib/types";

const Services = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: "relaxation",
      name: "Relaxation Session",
      description:
        "Perfect for stress relief and general wellness. Gentle pressure techniques to promote deep relaxation and balance.",
      price: 75,
      duration: 60,
      features: [
        "Full foot reflexology treatment",
        "Relaxation techniques",
        "Take-home care guide",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      popular: true,
    },
    {
      id: "deep-tissue",
      name: "Deep Tissue Session",
      description:
        "Intensive treatment for chronic pain and tension. Deeper pressure targeting specific problem areas and energy blockages.",
      price: 95,
      duration: 75,
      features: [
        "Extended deep tissue work",
        "Targeted problem areas",
        "Hot towel treatment",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      therapeutic: true,
    },
    {
      id: "meridian",
      name: "Meridian-Focused",
      description:
        "Traditional Chinese medicine approach focusing on energy meridians and specific organ systems for targeted healing.",
      price: 85,
      duration: 60,
      features: [
        "Meridian-based treatment",
        "Energy flow optimization",
        "Personalized approach",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      targeted: true,
    },
  ];

  const addOns: AddOn[] = [
    {
      id: "aromatherapy",
      name: "Aromatherapy",
      description: "Essential oils to enhance relaxation",
      price: 15,
      icon: "🌸",
    },
    {
      id: "hot-stones",
      name: "Hot Stones",
      description: "Heated stones for deeper muscle relaxation",
      price: 20,
      icon: "🔥",
    },
    {
      id: "foot-soak",
      name: "Foot Soak",
      description: "Herbal foot bath preparation",
      price: 10,
      icon: "🧴",
    },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Reflexology Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our range of specialized foot reflexology treatments
              designed to meet your specific wellness goals
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service) => (
              <Card
                key={service.id}
                className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedService(service.id)}
              >
                <img
                  src={service.imageUrl}
                  alt={service.name}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      {service.name}
                    </h3>
                    <span className="text-brand-pink-600 font-bold text-lg">
                      ${service.price}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="mr-4">{service.duration} minutes</span>
                    {service.popular && (
                      <>
                        <Star className="h-4 w-4 mr-1" />
                        <span>Most Popular</span>
                      </>
                    )}
                    {service.therapeutic && (
                      <>
                        <Target className="h-4 w-4 mr-1" />
                        <span>Therapeutic</span>
                      </>
                    )}
                    {service.targeted && (
                      <>
                        <Target className="h-4 w-4 mr-1" />
                        <span>Targeted</span>
                      </>
                    )}
                  </div>
                  <ul className="text-sm text-gray-600 mb-6 space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                  <Link href="/booking">
                    <Button className="w-full bg-brand-pink-600 hover:bg-brand-pink-700 text-white py-3 rounded-full font-semibold">
                      Book This Session
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-on Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Enhancement Add-ons
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {addOns.map((addOn) => (
                <div key={addOn.id} className="text-center">
                  <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">{addOn.icon}</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {addOn.name}
                  </h4>
                  <p className="text-gray-600 text-sm mb-2">
                    {addOn.description}
                  </p>
                  <p className="text-brand-pink-600 font-semibold">
                    +${addOn.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Compare Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find the perfect treatment for your specific needs and wellness
              goals
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Best For
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pressure Level
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          Relaxation Session
                        </div>
                        <Badge className="bg-brand-pink-100 text-brand-pink-700 text-xs">
                          Most Popular
                        </Badge>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    60 minutes
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $75
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Stress relief, general wellness
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Gentle
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          Deep Tissue Session
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          Therapeutic
                        </Badge>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    75 minutes
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $95
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Chronic pain, tension
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      Firm
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          Meridian-Focused
                        </div>
                        <Badge variant="outline" className="text-xs">
                          Targeted
                        </Badge>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    60 minutes
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    $85
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Energy balancing, specific organs
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Moderate
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Gift Certificates */}
      <section className="py-20 bg-gradient-to-r from-brand-pink-600 to-brand-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Gift the Experience of Wellness
          </h2>
          <p className="text-brand-pink-100 mb-6">
            Perfect for birthdays, holidays, or any special occasion. Our gift
            certificates never expire.
          </p>
          <Link href="/shop#gift-cards">
            <Button className="bg-white text-brand-pink-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold">
              Purchase Gift Certificate
            </Button>
          </Link>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Book Your Session?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose your preferred service and schedule your appointment online.
            It's quick and easy!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white px-8 py-4 rounded-full font-semibold text-lg">
                Book Appointment
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-brand-pink-600 text-brand-pink-600 hover:bg-brand-pink-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg"
              >
                Have Questions?
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
