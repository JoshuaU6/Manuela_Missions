import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertVolunteerSchema, type InsertVolunteer } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { HandHeart, Users, Clock, Heart } from "lucide-react";
import { useState } from "react";

export default function Volunteer() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [availability, setAvailability] = useState<string[]>([]);

  const form = useForm<InsertVolunteer>({
    resolver: zodResolver(insertVolunteerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      skills: "",
      availability: "",
      experience: "",
      motivation: "",
    },
  });

  const volunteerMutation = useMutation({
    mutationFn: (data: InsertVolunteer) => apiRequest("POST", "/api/volunteer", data),
    onSuccess: () => {
      toast({
        title: "Volunteer application submitted!",
        description: "Thank you for your interest. We'll contact you soon with next steps.",
      });
      form.reset();
      setAvailability([]);
      queryClient.invalidateQueries({ queryKey: ["/api/volunteers"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to submit application",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertVolunteer) => {
    const formData = {
      ...data,
      availability: availability.join(", "),
    };
    volunteerMutation.mutate(formData);
  };

  const handleAvailabilityChange = (day: string, checked: boolean) => {
    if (checked) {
      setAvailability([...availability, day]);
    } else {
      setAvailability(availability.filter(d => d !== day));
    }
  };

  const availabilityDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-secondary to-secondary-600 text-white" data-testid="volunteer-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="volunteer-hero-title">Become a Volunteer</h1>
          <p className="text-xl lg:text-2xl text-secondary-100 max-w-3xl mx-auto" data-testid="volunteer-hero-description">
            Join our mission to bring hope and healing to communities. Your time and skills can make a real difference in someone's life.
          </p>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-20 bg-gray-50" data-testid="why-volunteer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="why-volunteer-title">Why Volunteer with Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="why-volunteer-description">
              Make a meaningful impact while developing new skills and connections
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="volunteer-benefit-1">
              <CardContent className="p-8">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Make a Difference</h3>
                <p className="text-gray-600">
                  Directly impact the lives of vulnerable individuals and families in our community
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="volunteer-benefit-2">
              <CardContent className="p-8">
                <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Build Community</h3>
                <p className="text-gray-600">
                  Connect with like-minded individuals who share your passion for helping others
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="volunteer-benefit-3">
              <CardContent className="p-8">
                <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HandHeart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Personal Growth</h3>
                <p className="text-gray-600">
                  Develop new skills, gain experience, and grow personally through service
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-20 bg-white" data-testid="volunteer-opportunities">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="opportunities-title">Volunteer Opportunities</h2>
            <p className="text-xl text-gray-600" data-testid="opportunities-description">
              Find the perfect way to contribute your skills and time
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card data-testid="opportunity-education">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Education Support</h3>
                <p className="text-gray-600 mb-4">Help with tutoring, mentoring, and educational activities</p>
                <ul className="text-sm text-gray-500">
                  <li>• Tutoring students</li>
                  <li>• Academic mentoring</li>
                  <li>• Educational workshops</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="opportunity-health">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Health Outreach</h3>
                <p className="text-gray-600 mb-4">Support health programs and community outreach</p>
                <ul className="text-sm text-gray-500">
                  <li>• Health education</li>
                  <li>• Community screenings</li>
                  <li>• Health awareness campaigns</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="opportunity-empowerment">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Empowerment Programs</h3>
                <p className="text-gray-600 mb-4">Facilitate workshops and support groups</p>
                <ul className="text-sm text-gray-500">
                  <li>• Life skills training</li>
                  <li>• Support group facilitation</li>
                  <li>• Leadership development</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="opportunity-admin">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Administrative Support</h3>
                <p className="text-gray-600 mb-4">Help with office tasks and organizational activities</p>
                <ul className="text-sm text-gray-500">
                  <li>• Data entry</li>
                  <li>• Event planning</li>
                  <li>• Communications</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="opportunity-fundraising">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Fundraising</h3>
                <p className="text-gray-600 mb-4">Help raise funds and awareness for our programs</p>
                <ul className="text-sm text-gray-500">
                  <li>• Event organizing</li>
                  <li>• Social media</li>
                  <li>• Grant writing</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="opportunity-special">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Special Skills</h3>
                <p className="text-gray-600 mb-4">Use your professional skills to help our mission</p>
                <ul className="text-sm text-gray-500">
                  <li>• Medical professionals</li>
                  <li>• Legal advice</li>
                  <li>• IT support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Volunteer Application Form */}
      <section className="py-20 bg-gray-50" data-testid="volunteer-form-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card data-testid="volunteer-form-card">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Volunteer Application</CardTitle>
              <p className="text-gray-600">Tell us about yourself and how you'd like to help</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="volunteer-form">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input 
                      id="firstName" 
                      {...form.register("firstName")}
                      className="mt-2"
                      data-testid="input-firstname"
                    />
                    {form.formState.errors.firstName && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input 
                      id="lastName" 
                      {...form.register("lastName")}
                      className="mt-2"
                      data-testid="input-lastname"
                    />
                    {form.formState.errors.lastName && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      {...form.register("email")}
                      className="mt-2"
                      data-testid="input-email"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      {...form.register("phone")}
                      className="mt-2"
                      data-testid="input-phone"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="skills">Skills and Qualifications</Label>
                  <Textarea 
                    id="skills" 
                    {...form.register("skills")}
                    placeholder="Tell us about your relevant skills, qualifications, or experience"
                    className="mt-2"
                    data-testid="input-skills"
                  />
                </div>

                <div>
                  <Label className="text-base font-medium">Availability</Label>
                  <p className="text-sm text-gray-600 mb-3">Select the days you're available to volunteer</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3" data-testid="availability-checkboxes">
                    {availabilityDays.map((day) => (
                      <div key={day} className="flex items-center space-x-2">
                        <Checkbox 
                          id={day}
                          checked={availability.includes(day)}
                          onCheckedChange={(checked) => handleAvailabilityChange(day, checked as boolean)}
                          data-testid={`checkbox-${day.toLowerCase()}`}
                        />
                        <Label htmlFor={day} className="text-sm">{day}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="experience">Previous Volunteer Experience</Label>
                  <Textarea 
                    id="experience" 
                    {...form.register("experience")}
                    placeholder="Describe any previous volunteer work or relevant experience"
                    className="mt-2"
                    data-testid="input-experience"
                  />
                </div>

                <div>
                  <Label htmlFor="motivation">Why do you want to volunteer with us?</Label>
                  <Textarea 
                    id="motivation" 
                    {...form.register("motivation")}
                    placeholder="Tell us what motivates you to volunteer and how you'd like to contribute"
                    className="mt-2"
                    data-testid="input-motivation"
                  />
                  {form.formState.errors.motivation && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.motivation.message}</p>
                  )}
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-secondary hover:bg-secondary/90 text-white"
                  disabled={volunteerMutation.isPending}
                  data-testid="button-submit-volunteer"
                >
                  {volunteerMutation.isPending ? "Submitting..." : "Submit Application"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
