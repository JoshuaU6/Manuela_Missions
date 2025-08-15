import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold mb-4" data-testid="footer-logo">Manuela Missions</div>
            <p className="text-gray-300 mb-6 max-w-md" data-testid="footer-description">
              Bringing hope and healing to communities since 2004. Walking alongside survivors, youth, and vulnerable individuals with trauma-informed, spirit-led care.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg transition-colors" data-testid="social-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg transition-colors" data-testid="social-twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg transition-colors" data-testid="social-instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg transition-colors" data-testid="social-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-quicklinks-title">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/programs" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-programs-link">Our Programs</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-about-link">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-contact-link">Contact</Link></li>
              <li><Link href="/donate" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-donate-link">Donate</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-contactinfo-title">Contact Info</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center" data-testid="footer-email">
                <Mail className="h-4 w-4 mr-2" />
                <a href="mailto:info@manuelamissions.com" className="hover:text-white transition-colors">
                  info@manuelamissions.com
                </a>
              </li>
              <li className="flex items-center" data-testid="footer-phone1">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:+2349037454858" className="hover:text-white transition-colors">
                  +234 903 745 4858
                </a>
              </li>
              <li className="flex items-center ml-6" data-testid="footer-phone2">
                <a href="tel:+2348029440240" className="hover:text-white transition-colors">
                  +234 802 944 0240
                </a>
              </li>
              <li className="flex items-start" data-testid="footer-address">
                <MapPin className="h-4 w-4 mr-2 mt-1" />
                <span>Surulere, Lagos State, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400" data-testid="footer-copyright">
          <p>&copy; 2024 Manuela Missions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
