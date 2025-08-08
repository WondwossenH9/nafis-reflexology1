import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Your Reflexologist
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get to know the certified professional behind Nafis Reflexology and learn about our approach to holistic wellness
          </p>
        </div>

        <Card className="overflow-hidden shadow-2xl">
          <div className="relative aspect-video bg-gray-900">
            {/* Video Placeholder - Replace with actual video */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-brand-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="h-8 w-8 ml-1" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Welcome to Nafis Reflexology</h3>
                <p className="text-brand-pink-200 max-w-md mx-auto">
                  Hi, I'm [Practitioner Name], your certified reflexologist. 
                  With over 10 years of experience in holistic healing, I'm passionate 
                  about helping clients find natural relief and balance through the 
                  ancient art of foot reflexology.
                </p>
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black bg-opacity-50 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white hover:text-gray-900"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <span className="text-white text-sm">1:23 / 2:45</span>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white hover:text-gray-900"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            </div>

            {/* Video Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
              <div className="h-full bg-brand-pink-600 w-1/3"></div>
            </div>
          </div>

          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  About Your Practitioner
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-brand-pink-600 rounded-full mr-3"></span>
                    Certified by International Institute of Reflexology
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-brand-pink-600 rounded-full mr-3"></span>
                    10+ years of experience in holistic healing
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-brand-pink-600 rounded-full mr-3"></span>
                    Specialized in stress relief and pain management
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-brand-pink-600 rounded-full mr-3"></span>
                    Continuing education in advanced reflexology techniques
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Our Approach
                </h3>
                <p className="text-gray-600 mb-4">
                  At Nafis Reflexology, we believe in treating the whole person, not just symptoms. 
                  Our sessions are personalized to your unique needs and wellness goals.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-brand-pink-100 text-brand-pink-700 rounded-full text-sm">
                    Personalized Care
                  </span>
                  <span className="px-3 py-1 bg-brand-pink-100 text-brand-pink-700 rounded-full text-sm">
                    Holistic Approach
                  </span>
                  <span className="px-3 py-1 bg-brand-pink-100 text-brand-pink-700 rounded-full text-sm">
                    Evidence-Based
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <p className="text-gray-600 mb-4">
            Ready to start your wellness journey with a certified professional?
          </p>
          <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white px-8 py-3 rounded-full font-semibold">
            Book Your First Session
          </Button>
        </div>
      </div>
    </section>
  );
} 