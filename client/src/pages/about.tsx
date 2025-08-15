import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Award, MapPin } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="about-hero-title">About Manuela Missions</h1>
          <p className="text-xl lg:text-2xl text-gray-100 max-w-3xl mx-auto" data-testid="about-hero-description">
            A faith-based nonprofit organization bringing hope and healing to communities since 2004
          </p>
        </div>
      </section>

      {/* Foundation Story */}
      <section className="py-20 bg-white" data-testid="foundation-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="foundation-title">Our Foundation Story</h2>
              <p className="text-lg text-gray-600 mb-6" data-testid="foundation-description">
                Founded in 2004 after the miraculous healing of Mrs. Becky Unoarumhi (Mummy Becky), Manuela Missions is a faith-based nonprofit rooted in Surulere, Nigeria. Born from divine restoration, our mission is to walk alongside survivors of violence, underserved youth, and vulnerable individuals—offering healing, stability, and purpose through trauma-informed, spirit-led care.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                What started as a personal testimony of healing and restoration has grown into a comprehensive organization dedicated to serving the most vulnerable members of our community. We believe that every person deserves dignity, hope, and the opportunity to rebuild their lives.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Foundation building and community" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="foundation-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="py-20 bg-gray-50" data-testid="vision-mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-l-4 border-l-primary" data-testid="vision-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Vision Statement</h3>
                <p className="text-lg text-gray-600 italic">
                  To graciously care for abused women and other vulnerable persons – Matthew 9:35 – 38.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-secondary" data-testid="mission-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Mission Statement</h3>
                <p className="text-lg text-gray-600 italic">
                  To bring succor and restore GOD's plan to the needy – 2 Corinthians 1:3-6.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="values-title">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="values-description">
              These values guide everything we do and shape how we serve our community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="value-compassion">
              <CardContent className="p-8">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Compassion</h3>
                <p className="text-gray-600">
                  We approach every individual with empathy, understanding, and unconditional love, recognizing the dignity in every person.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="value-integrity">
              <CardContent className="p-8">
                <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Integrity</h3>
                <p className="text-gray-600">
                  We maintain the highest standards of honesty, transparency, and accountability in all our operations and relationships.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="value-empowerment">
              <CardContent className="p-8">
                <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Empowerment</h3>
                <p className="text-gray-600">
                  We believe in building capacity and providing tools that enable individuals to transform their own lives and communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-gray-50" data-testid="location-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="location-title">Our Location</h2>
              <p className="text-lg text-gray-600 mb-8" data-testid="location-description">
                We are proudly rooted in Surulere, Lagos State, Nigeria, serving the local community and extending our reach to surrounding areas where the need is greatest.
              </p>
              <div className="flex items-start mb-6">
                <div className="bg-primary text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Headquarters</h3>
                  <p className="text-gray-600">Surulere, Lagos State, Nigeria</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Lagos Nigeria community" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="location-image"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
