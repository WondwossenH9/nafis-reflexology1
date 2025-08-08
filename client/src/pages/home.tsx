import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import HeroSection from "@/components/hero-section";
import InstagramFeed from "@/components/instagram-feed";
import VideoIntro from "@/components/video-intro";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star } from "lucide-react";
import type { BlogPost, Testimonial } from "@shared/schema";

const Home = () => {
  const { data: featuredPosts, isLoading: postsLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts/featured"],
  });

  const { data: featuredTestimonials, isLoading: testimonialsLoading } =
    useQuery<Testimonial[]>({
      queryKey: ["/api/testimonials/featured"],
    });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Video Intro Section */}
      <VideoIntro />

      {/* About Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Foot pressure points therapy and reflexology chart"
                className="rounded-xl shadow-lg w-full h-auto mb-8 lg:mb-0"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What is Foot Reflexology?
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Foot reflexology is an ancient healing practice that applies
                pressure to specific points on the feet. These points correspond
                to different organs and systems throughout the body, promoting
                healing and restoring natural balance.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">😌</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Stress Relief
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Reduces cortisol levels and promotes deep relaxation
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💓</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Better Circulation
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Improves blood flow and oxygen delivery
                  </p>
                </div>
              </div>
              <Link href="/about">
                <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">
                  Learn More About Reflexology
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Reflexology Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our range of specialized foot reflexology treatments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="hover:shadow-xl transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250"
                alt="Relaxation foot reflexology session"
                className="w-full h-48 object-cover rounded-t-lg"
                loading="lazy"
              />
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Relaxation Session
                  </h3>
                  <Badge className="bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200">
                    Most Popular
                  </Badge>
                </div>
                <p className="text-brand-pink-600 font-bold text-lg mb-4">
                  $75
                </p>
                <p className="text-gray-600 mb-4">
                  Perfect for stress relief and general wellness. Gentle
                  pressure techniques to promote deep relaxation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250"
                alt="Deep tissue foot reflexology treatment"
                className="w-full h-48 object-cover rounded-t-lg"
                loading="lazy"
              />
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Deep Tissue Session
                  </h3>
                  <Badge variant="secondary">Therapeutic</Badge>
                </div>
                <p className="text-brand-pink-600 font-bold text-lg mb-4">
                  $95
                </p>
                <p className="text-gray-600 mb-4">
                  Intensive treatment for chronic pain and tension. Deeper
                  pressure targeting specific problem areas.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250"
                alt="Meridian-focused foot reflexology treatment"
                className="w-full h-48 object-cover rounded-t-lg"
                loading="lazy"
              />
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Meridian-Focused
                  </h3>
                  <Badge variant="outline">Targeted</Badge>
                </div>
                <p className="text-brand-pink-600 font-bold text-lg mb-4">
                  $85
                </p>
                <p className="text-gray-600 mb-4">
                  Traditional approach focusing on energy meridians for targeted
                  healing.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Latest Wellness Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed about reflexology benefits and holistic health
            </p>
          </div>

          {postsLoading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {featuredPosts?.slice(0, 2).map((post) => (
                <Card
                  key={post.id}
                  className="hover:shadow-xl transition-shadow"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                    loading="lazy"
                  />
                  <CardContent className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <span>{post.category}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime} min read</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-brand-pink-600 cursor-pointer">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {new Date(post.publishedAt!).toLocaleDateString()}
                      </span>
                      <Link href={`/blog/${post.slug}`}>
                        <Button variant="ghost" className="text-brand-pink-600">
                          Read More →
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center">
            <Link href="/blog">
              <Button variant="outline" className="border-brand-pink-600 text-brand-pink-600 hover:bg-brand-pink-600 hover:text-white">
                View All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from clients who have experienced healing benefits
            </p>
          </div>

          {testimonialsLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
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
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {featuredTestimonials?.slice(0, 3).map((testimonial) => (
                <Card
                  key={testimonial.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex text-brand-pink-500 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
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
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center">
            <Link href="/testimonials">
              <Button variant="outline" className="border-brand-pink-600 text-brand-pink-600 hover:bg-brand-pink-600 hover:text-white">
                Read More Reviews
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-pink-600 to-brand-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Begin Your Wellness Journey?
          </h2>
          <p className="text-xl text-brand-pink-100 mb-8">
            Experience the healing power of foot reflexology. Book your session
            today and take the first step toward better health and balance.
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

export default Home;
