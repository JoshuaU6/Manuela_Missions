import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, HeartPulse, Users, BookOpen, Stethoscope, Handshake } from "lucide-react";

export default function Programs() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white" data-testid="programs-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="programs-hero-title">Our Programs</h1>
          <p className="text-xl lg:text-2xl text-gray-100 max-w-3xl mx-auto" data-testid="programs-hero-description">
            Through our three core programs, we address the fundamental needs of education, health, and empowerment in underserved communities across Nigeria.
          </p>
        </div>
      </section>

      {/* Education Program */}
      <section id="education" className="py-20 bg-white" data-testid="education-program">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" data-testid="education-title">Education Program</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8" data-testid="education-description">
                Education is at the heart of Manuela Missions Programs, this is a platform that supports and encourages individuals to learn new vocations and garner knowledge in schools of good educational quality.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card data-testid="education-feature-1">
                  <CardContent className="p-6">
                    <BookOpen className="h-8 w-8 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Scholarship Programs</h3>
                    <p className="text-gray-600">Providing financial support for deserving students to access quality education</p>
                  </CardContent>
                </Card>
                <Card data-testid="education-feature-2">
                  <CardContent className="p-6">
                    <Users className="h-8 w-8 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Vocational Training</h3>
                    <p className="text-gray-600">Skills development programs to empower individuals with practical abilities</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Students learning in classroom" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="education-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Health Program */}
      <section id="health" className="py-20 bg-gray-50" data-testid="health-program">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Healthcare workers providing medical care" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="health-image"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center mb-6">
                <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <HeartPulse className="h-8 w-8" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" data-testid="health-title">Health Program</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8" data-testid="health-description">
                We carry out outreach programs spread throughout the year covering different areas of health, these outreaches cover health talks, consultations, testing and referrals when the need be.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card data-testid="health-feature-1">
                  <CardContent className="p-6">
                    <Stethoscope className="h-8 w-8 text-green-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Medical Outreach</h3>
                    <p className="text-gray-600">Free medical consultations and basic healthcare services for underserved communities</p>
                  </CardContent>
                </Card>
                <Card data-testid="health-feature-2">
                  <CardContent className="p-6">
                    <Users className="h-8 w-8 text-green-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Health Education</h3>
                    <p className="text-gray-600">Community health talks and awareness programs on preventive care</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Empowerment Program */}
      <section id="empowerment" className="py-20 bg-white" data-testid="empowerment-program">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <Users className="h-8 w-8" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" data-testid="empowerment-title">Empowerment Program</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8" data-testid="empowerment-description">
                At Manuela Missions, Empowerment Program is a major developmental strategy to empower individuals with the ability to overcome their peculiar obstacles or challenges.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card data-testid="empowerment-feature-1">
                  <CardContent className="p-6">
                    <Handshake className="h-8 w-8 text-orange-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Community Support</h3>
                    <p className="text-gray-600">Building networks of support for vulnerable individuals and families</p>
                  </CardContent>
                </Card>
                <Card data-testid="empowerment-feature-2">
                  <CardContent className="p-6">
                    <Users className="h-8 w-8 text-orange-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Life Skills Training</h3>
                    <p className="text-gray-600">Workshops on personal development, financial literacy, and leadership</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Community empowerment workshop" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="empowerment-image"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
