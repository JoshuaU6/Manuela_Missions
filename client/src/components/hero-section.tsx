import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, HandHeart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary-600 to-secondary-600 text-white" data-testid="hero-section">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="hero-title">
            Bringing Hope and Healing to Communities
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-gray-100" data-testid="hero-description">
            Since 2004, we've been walking alongside survivors of violence, underserved youth, and vulnerable individuals in Nigeria—offering healing, stability, and purpose through trauma-informed, spirit-led care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/donate">
              <Button 
                size="lg" 
                className="bg-urgent hover:bg-urgent-600 text-white px-8 py-4 text-lg font-semibold"
                data-testid="hero-donate-button"
              >
                <Heart className="mr-2 h-5 w-5" />
                Donate Now
              </Button>
            </Link>
            <Link href="/volunteer">
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white text-primary hover:bg-gray-50 px-8 py-4 text-lg font-semibold border-white"
                data-testid="hero-volunteer-button"
              >
                <HandHeart className="mr-2 h-5 w-5" />
                Get Involved
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
