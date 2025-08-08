import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";
import type { BlogPost } from "@shared/schema";

const Blog = () => {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  const { data: featuredPosts } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts/featured"],
  });

  const categories = ["All", "Health & Wellness", "Self-Care", "Research", "Pregnancy Care", "Foot Health", "Seasonal Care"];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Wellness Resources & Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed about reflexology benefits, self-care tips, and the
              latest in holistic health
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search articles..."
                className="pl-10 pr-4 py-2"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={category === "All" ? "default" : "secondary"}
                className={
                  category === "All"
                    ? "bg-brand-pink-600 hover:bg-brand-pink-700"
                    : "hover:bg-brand-pink-100"
                }
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredPosts && featuredPosts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Featured Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {featuredPosts.slice(0, 2).map((post) => (
                <Card
                  key={post.id}
                  className="hover:shadow-xl transition-shadow overflow-hidden"
                >
                  <img
                     src={post.imageUrl}
                     alt={post.title}
                     className="w-full h-64 object-cover"
                     loading="lazy"
                   />
                  <CardContent className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <Badge className="bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200 mr-3">
                        Featured
                      </Badge>
                      <span>{post.category}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime} min read</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-brand-pink-600 cursor-pointer">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {new Date(post.publishedAt!).toLocaleDateString()}
                      </span>
                      <Link href={`/blog/${post.slug}`}>
                        <Button
                          variant="ghost"
                          className="text-brand-pink-600 hover:text-brand-pink-700"
                        >
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            All Articles
          </h2>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-3 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts?.map((post) => (
                <Card
                  key={post.id}
                  className="hover:shadow-xl transition-shadow overflow-hidden"
                >
                  <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-48 object-cover"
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
                        <Button
                          variant="ghost"
                          className="text-brand-pink-600 hover:text-brand-pink-700 font-medium text-sm"
                        >
                          Read More →
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && (!posts || posts.length === 0) && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles found.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-brand-pink-600 to-brand-pink-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated on Wellness Tips
          </h2>
          <p className="text-brand-pink-100 mb-8">
            Get the latest reflexology insights and self-care tips delivered to
            your inbox monthly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1"
            />
            <Button className="bg-white text-brand-pink-600 hover:bg-gray-100 px-6 py-2 font-semibold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
