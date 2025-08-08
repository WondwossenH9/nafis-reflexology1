import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProgressTracker from "@/components/progress-tracker";
import type { Booking } from "@shared/schema";

export default function Portal() {
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { data: bookings } = useQuery<Booking[]>({ queryKey: ["/api/bookings"] });

  const myBookings = (bookings || []).filter((b) => b.email.toLowerCase() === email.toLowerCase());

  const handleLogin = () => {
    if (email && myBookings.length > 0) {
      setIsLoggedIn(true);
    }
  };

  if (isLoggedIn) {
    return (
      <div className="pt-16 min-h-screen">
        <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Welcome Back!</h1>
              <p className="text-xl text-gray-600">Track your wellness journey and manage your appointments</p>
            </div>

            <Tabs defaultValue="progress" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="progress">Progress Tracker</TabsTrigger>
                <TabsTrigger value="bookings">My Bookings</TabsTrigger>
                <TabsTrigger value="gifts">Gift Certificates</TabsTrigger>
              </TabsList>
              
              <TabsContent value="progress" className="mt-8">
                <ProgressTracker />
              </TabsContent>
              
              <TabsContent value="bookings" className="mt-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Your Appointment History</h3>
                    <div className="space-y-4">
                      {myBookings.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No bookings found for {email}</p>
                      ) : (
                        myBookings.map((booking) => (
                          <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold">{booking.serviceType}</h4>
                                <span className="px-2 py-1 bg-brand-pink-100 text-brand-pink-700 rounded-full text-xs">
                                  {booking.preferredDate}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">
                                {booking.preferredTime} • {booking.addOns?.join(", ") || "No add-ons"}
                              </p>
                            </div>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="gifts" className="mt-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Gift Certificates</h3>
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🎁</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">No Gift Certificates Yet</h4>
                      <p className="text-gray-600 mb-4">
                        Purchase a gift certificate for yourself or a loved one
                      </p>
                      <Button className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white">
                        Buy Gift Certificate
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Client Portal</h1>
          <p className="text-xl text-gray-600">Look up your appointments and track your wellness journey</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign In to Your Account</h2>
                <p className="text-gray-600">Enter your email to access your wellness portal</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 items-end">
                <div className="md:col-span-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email"
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="you@example.com"
                    className="mt-1"
                  />
                </div>
                <Button 
                  onClick={handleLogin}
                  className="bg-brand-pink-600 hover:bg-brand-pink-700 text-white"
                  disabled={!email}
                >
                  Sign In
                </Button>
              </div>
              
              {email && myBookings.length === 0 && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800 text-sm">
                    No bookings found for {email}. Please check your email or contact us if you believe this is an error.
                  </p>
                </div>
              )}
              
              <div className="mt-8 text-center">
                <p className="text-gray-600 text-sm">
                  Don't have an account? <Button variant="link" className="p-0 h-auto text-brand-pink-600">Book your first session</Button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
} 