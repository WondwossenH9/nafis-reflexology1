import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBookingSchema, type InsertBooking } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { MapPin, Clock, CreditCard, AlertCircle } from "lucide-react";

const Booking = () => {
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const form = useForm<InsertBooking>({
    resolver: zodResolver(insertBookingSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      serviceType: "",
      preferredDate: "",
      preferredTime: "",
      addOns: [],
      specialRequests: "",
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: (data: InsertBooking) =>
      apiRequest("POST", "/api/bookings", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Booking Confirmed!",
        description:
          "Thank you for your booking. We'll contact you shortly to confirm your appointment.",
      });
      form.reset();
      setSelectedAddOns([]);
    },
    onError: () => {
      toast({
        title: "Booking Failed",
        description:
          "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const services = [
    { value: "relaxation", label: "Relaxation Session ($75)" },
    { value: "deep-tissue", label: "Deep Tissue Session ($95)" },
    { value: "meridian", label: "Meridian-Focused ($85)" },
  ];

  const timeSlots = [
    "9:00 AM",
    "10:30 AM",
    "12:00 PM",
    "1:30 PM",
    "3:00 PM",
    "4:30 PM",
  ];

  const addOns = [
    { id: "aromatherapy", label: "Aromatherapy (+$15)" },
    { id: "hot-stones", label: "Hot Stones (+$20)" },
    { id: "foot-soak", label: "Foot Soak (+$10)" },
  ];

  const handleAddOnChange = (addOnId: string, checked: boolean) => {
    if (checked) {
      setSelectedAddOns([...selectedAddOns, addOnId]);
    } else {
      setSelectedAddOns(selectedAddOns.filter((id) => id !== addOnId));
    }
  };

  const onSubmit = (data: InsertBooking) => {
    const bookingData = {
      ...data,
      addOns: selectedAddOns,
    };
    createBookingMutation.mutate(bookingData);
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Book Your Appointment
            </h1>
            <p className="text-xl text-gray-600">
              Schedule your reflexology session online - it's quick and easy
            </p>
          </div>
        </div>
      </section>
      {/* Booking Form */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">
                    Book Your Session
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Service Selection */}
                    <div>
                      <Label htmlFor="serviceType">Service Type</Label>
                      <Select
                        onValueChange={(value) =>
                          form.setValue("serviceType", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service.value} value={service.value}>
                              {service.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {form.formState.errors.serviceType && (
                        <p className="text-sm text-red-600 mt-1">
                          {form.formState.errors.serviceType.message}
                        </p>
                      )}
                    </div>

                    {/* Date and Time */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="preferredDate">Preferred Date</Label>
                        <Input
                          type="date"
                          {...form.register("preferredDate")}
                          min={new Date().toISOString().split("T")[0]}
                        />
                        {form.formState.errors.preferredDate && (
                          <p className="text-sm text-red-600 mt-1">
                            {form.formState.errors.preferredDate.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="preferredTime">Preferred Time</Label>
                        <Select
                          onValueChange={(value) =>
                            form.setValue("preferredTime", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {form.formState.errors.preferredTime && (
                          <p className="text-sm text-red-600 mt-1">
                            {form.formState.errors.preferredTime.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Add-ons */}
                    <div>
                      <Label>Add-ons (Optional)</Label>
                      <div className="space-y-2 mt-2">
                        {addOns.map((addOn) => (
                          <div key={addOn.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={addOn.id}
                              checked={selectedAddOns.includes(addOn.id)}
                              onCheckedChange={(checked) =>
                                handleAddOnChange(addOn.id, checked === true)
                              }
                            />
                            <Label htmlFor={addOn.id} className="text-sm">
                              {addOn.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          {...form.register("fullName")}
                          placeholder="Enter your full name"
                        />
                        {form.formState.errors.fullName && (
                          <p className="text-sm text-red-600 mt-1">
                            {form.formState.errors.fullName.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          {...form.register("phone")}
                          placeholder="(555) 123-4567"
                        />
                        {form.formState.errors.phone && (
                          <p className="text-sm text-red-600 mt-1">
                            {form.formState.errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        type="email"
                        {...form.register("email")}
                        placeholder="your@email.com"
                      />
                      {form.formState.errors.email && (
                        <p className="text-sm text-red-600 mt-1">
                          {form.formState.errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="specialRequests">
                        Special Requests or Health Concerns
                      </Label>
                      <Textarea
                        {...form.register("specialRequests")}
                        rows={3}
                        placeholder="Any health conditions, preferences, or questions..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-brand-pink-600 hover:bg-brand-pink-700 text-white py-4 rounded-lg font-semibold text-lg"
                      disabled={createBookingMutation.isPending}
                    >
                      {createBookingMutation.isPending
                        ? "Processing..."
                        : "Book Appointment"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Booking Information Sidebar */}
            <div className="space-y-6">
              {/* Location */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <MapPin className="h-5 w-5 text-brand-pink-600 mr-2" />
                    <h4 className="font-semibold text-gray-900">Location</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    123 Wellness Center Drive
                    <br />
                    Peaceful Valley, CA 90210
                    <br />
                    Suite 15B
                  </p>
                </CardContent>
              </Card>

              {/* Hours */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <Clock className="h-5 w-5 text-brand-pink-600 mr-2" />
                    <h4 className="font-semibold text-gray-900">Hours</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>9:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>9:00 AM - 4:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <CreditCard className="h-5 w-5 text-brand-pink-600 mr-2" />
                    <h4 className="font-semibold text-gray-900">Payment</h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">We accept:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Cash and all major credit cards</li>
                    <li>• HSA/FSA cards welcome</li>
                    <li>• Payment due at time of service</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Cancellation Policy */}
              <Card className="border-brand-pink-200">
                <CardContent className="p-6 bg-brand-pink-50">
                  <div className="flex items-center mb-3">
                    <AlertCircle className="h-5 w-5 text-brand-pink-600 mr-2" />
                    <h4 className="font-semibold text-brand-pink-900">
                      Cancellation Policy
                    </h4>
                  </div>
                  <p className="text-brand-pink-700 text-sm">
                    Please provide at least 24 hours notice for cancellations or
                    rescheduling to avoid a cancellation fee.
                  </p>
                </CardContent>
              </Card>

              {/* Calendly Embed */}
              <Card>
                <CardContent className="p-0">
                  <div className="h-[630px] w-full">
                    <iframe
                      title="Calendly Scheduling"
                      src="https://calendly.com/your-business/60min?hide_gdpr_banner=1"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
