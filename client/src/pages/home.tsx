import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import ProgramCard from "@/components/program-card";
import ImpactStats from "@/components/impact-stats";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Sprout, GraduationCap, HeartPulse, ArrowRight, HandHeart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <HeroSection />

      {/* Mission Statement */}
      <section className="py-16 bg-gray-50" data-testid="mission-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="mission-title">Our Mission</h2>
            <p className="text-xl text-gray-600 mb-8" data-testid="mission-statement">
              To bring succor and restore GOD's plan to the needy – 2 Corinthians 1:3-6
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center" data-testid="mission-value-1">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Compassionate Care</h3>
                <p className="text-gray-600">Providing trauma-informed support to those who need it most</p>
              </div>
              <div className="text-center" data-testid="mission-value-2">
                <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Community Impact</h3>
                <p className="text-gray-600">Building stronger, more resilient communities together</p>
              </div>
              <div className="text-center" data-testid="mission-value-3">
                <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sprout className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Sustainable Growth</h3>
                <p className="text-gray-600">Empowering individuals to create lasting positive change</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white" data-testid="programs-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="programs-title">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="programs-description">
              Through our three core programs, we address the fundamental needs of education, health, and empowerment in underserved communities.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <ProgramCard
              title="Education Program"
              description="Education is at the heart of Manuela Missions Programs, this is a platform that supports and encourages individuals to learn new vocations and garner knowledge in schools of good educational quality."
              imageUrl="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              iconColor="bg-blue-600"
              icon={<GraduationCap className="h-4 w-4" />}
              category="Education"
              href="/programs#education"
            />
            
            <ProgramCard
              title="Health Program"
              description="We carry out outreach programs spread throughout the year covering different areas of health, these outreaches cover health talks, consultations, testing and referrals when the need be."
              imageUrl="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              iconColor="bg-green-600"
              icon={<HeartPulse className="h-4 w-4" />}
              category="Health"
              href="/programs#health"
            />
            
            <ProgramCard
              title="Empowerment Program"
              description="At Manuela Missions, Empowerment Program is a major developmental strategy to empower individuals with the ability to overcome their peculiar obstacles or challenges."
              imageUrl="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              iconColor="bg-orange-600"
              icon={<Users className="h-4 w-4" />}
              category="Empowerment"
              href="/programs#empowerment"
            />
          </div>
        </div>
      </section>

      <ImpactStats />

      {/* About Section */}
      <section className="py-20 bg-gray-50" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="about-title">About Manuela Missions</h2>
              <p className="text-lg text-gray-600 mb-6" data-testid="about-description">
                Founded in 2004 after the miraculous healing of Mrs. Becky Unoarumhi (Mummy Becky), Manuela Missions is a faith-based nonprofit rooted in Surulere, Nigeria. Born from divine restoration, our mission is to walk alongside survivors of violence, underserved youth, and vulnerable individuals—offering healing, stability, and purpose through trauma-informed, spirit-led care.
              </p>
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid="vision-title">Vision Statement</h3>
                <p className="text-gray-600 italic" data-testid="vision-statement">To graciously care for abused women and other vulnerable persons – Matthew 9:35 – 38.</p>
              </div>
              <Link href="/about">
                <Button className="bg-primary hover:bg-primary/90 text-white" data-testid="about-learn-more">
                  Learn More About Our Foundation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Foundation building and community" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="about-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-30 rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm opacity-90">Serving communities in Surulere, Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-white" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Volunteer CTA */}
            <div className="bg-gradient-to-br from-secondary to-secondary-600 rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden" data-testid="volunteer-cta">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative">
                <div className="mb-6">
                  <HandHeart className="h-12 w-12 mb-4" />
                  <h3 className="text-2xl lg:text-3xl font-bold mb-4">Become a Volunteer</h3>
                  <p className="text-secondary-100 mb-6">
                    Join our mission to bring hope and healing to communities. Your time and skills can make a real difference in someone's life.
                  </p>
                </div>
                <Link href="/volunteer">
                  <Button variant="secondary" className="bg-white text-secondary hover:bg-gray-50" data-testid="volunteer-cta-button">
                    Start Volunteering <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Donation CTA */}
            <div className="bg-gradient-to-br from-urgent to-urgent-600 rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden" data-testid="donation-cta">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative">
                <div className="mb-6">
                  <Heart className="h-12 w-12 mb-4" />
                  <h3 className="text-2xl lg:text-3xl font-bold mb-4">Make a Donation</h3>
                  <p className="text-urgent-100 mb-6">
                    Your generous contribution helps us continue our vital work in education, health, and empowerment programs across Nigeria.
                  </p>
                </div>
                <Link href="/donate">
                  <Button variant="secondary" className="bg-white text-urgent hover:bg-gray-50" data-testid="donation-cta-button">
                    Donate Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
