import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-16 bg-gradient-to-br from-brand-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Relieve Stress &{" "}
              <span className="text-brand-pink-600">Improve Health</span> with
              Professional Foot Reflexology
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Experience the ancient healing art of foot reflexology. Our
              certified therapists help restore balance, reduce stress, and
              promote natural healing through targeted pressure point therapy.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/booking">
                <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
                  Book Your Session
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  variant="outline"
                  className="border-2 border-brand-pink-600 text-brand-pink-600 hover:bg-brand-pink-600 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all"
                >
                  Learn More
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Check className="h-4 w-4 text-brand-pink-600 mr-2" />
                Certified Therapists
              </div>
              <div className="flex items-center">
                <Check className="h-4 w-4 text-brand-pink-600 mr-2" />
                Natural Healing
              </div>
              <div className="flex items-center">
                <Check className="h-4 w-4 text-brand-pink-600 mr-2" />
                Proven Results
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Professional foot reflexology massage session"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border-l-4 border-brand-pink-600">
              <div className="flex items-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">500+</p>
                  <p className="text-sm text-gray-600">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
