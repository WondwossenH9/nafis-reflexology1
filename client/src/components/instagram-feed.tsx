import { Card, CardContent } from "@/components/ui/card";
import { Instagram, Heart, MessageCircle } from "lucide-react";

interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  timestamp: string;
}

const samplePosts: InstagramPost[] = [
  {
    id: "1",
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    caption: "Today's reflexology session was pure bliss! ✨ #WellnessWednesday #Reflexology",
    likes: 42,
    comments: 8,
    timestamp: "2 hours ago"
  },
  {
    id: "2", 
    imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    caption: "Client testimonial: 'After just 3 sessions, my migraines are significantly reduced!' 💆‍♀️",
    likes: 67,
    comments: 12,
    timestamp: "1 day ago"
  },
  {
    id: "3",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", 
    caption: "Deep tissue reflexology for chronic pain relief. Book your session today! 📅",
    likes: 89,
    comments: 15,
    timestamp: "3 days ago"
  },
  {
    id: "4",
    imageUrl: "https://images.unsplash.com/photo-1604335399105-a0aed0f21c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    caption: "New herbal foot soak kits now available in our shop! 🌿 #SelfCare",
    likes: 34,
    comments: 6,
    timestamp: "5 days ago"
  }
];

export default function InstagramFeed() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Instagram className="h-8 w-8 text-pink-600 mr-2" />
            <h2 className="text-3xl font-bold text-gray-900">Follow Our Journey</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See real client experiences, wellness tips, and behind-the-scenes moments
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {samplePosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
              <div className="relative">
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 hover:opacity-100 transition-opacity duration-300 text-white text-center p-4">
                    <div className="flex items-center justify-center space-x-4 mb-2">
                      <div className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        <span className="text-sm">{post.likes}</span>
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        <span className="text-sm">{post.comments}</span>
                      </div>
                    </div>
                    <p className="text-xs line-clamp-2">{post.caption}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.instagram.com/nafisreflexology"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all"
          >
            <Instagram className="h-5 w-5 mr-2" />
            Follow @nafisreflexology
          </a>
        </div>
      </div>
    </section>
  );
} 