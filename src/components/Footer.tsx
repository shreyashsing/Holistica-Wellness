
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-r from-teal-800 via-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-6 w-fit" onClick={handleLinkClick}>
              <img 
                src="/Holistica New Logo.png" 
                alt="Holistica World Logo" 
                className="h-20 w-auto"
              />
    
            </Link>
            <p className="text-white/80 mb-6 max-w-md leading-relaxed">
              Transforming lives through the perfect blend of modern medical science and ancient Ayurvedic wisdom. 
              Experience holistic healthcare that treats the root cause, not just symptoms.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors">
                <Phone className="h-5 w-5 text-teal-300" />
                <a href="tel:+919173878263" className="hover:text-white transition-colors">+91 91738 78263</a>
              </div>
              <div className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors">
                <Mail className="h-5 w-5 text-teal-300" />
                <a href="mailto:holisticaworld@gmail.com" className="hover:text-white transition-colors">holisticaworld@gmail.com</a>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <MapPin className="h-5 w-5 text-teal-300" />
                <span>415 Atlanta Shoppers, Vesu, Surat, Gujarat</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <Clock className="h-5 w-5 text-teal-300" />
                <span>Mon-Fri: 9AM-6PM | Sat: 9AM-2PM | Sun: Closed</span>
              </div>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Specialties & Treatments */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-teal-200">Our Specialties</h3>
            <ul className="space-y-3">
              <li><Link to="/specialties/diabetes" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Diabetes Reversal</Link></li>
              <li><Link to="/specialties/hypertension" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Heart Health</Link></li>
              <li><Link to="/specialties/mental-health" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Mental Wellness</Link></li>
              <li><Link to="/specialties/pcod" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">PCOD/PCOS Care</Link></li>
              <li><Link to="/treatments/ayurveda" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Ayurveda</Link></li>
              <li><Link to="/treatments/yoga-therapy" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Yoga Therapy</Link></li>
            </ul>
          </div>

          {/* Programs & Pages */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-teal-200">Programs & Services</h3>
            <ul className="space-y-3">
              <li><Link to="/programs/fertility" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Fertility Program</Link></li>
              <li><Link to="/programs/longevity" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Longevity Optimization</Link></li>
              <li><Link to="/programs/onco-care" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Onco Care</Link></li>
              <li><Link to="/programs/health-retreats" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Health Retreats</Link></li>
              <li><Link to="/patient-stories" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">Patient Stories</Link></li>
              <li><Link to="/about" onClick={handleLinkClick} className="text-white/80 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">About Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-center md:text-left">
              © 2024 Holistica World. All rights reserved.
            </p>
            <p className="text-white/60 text-center md:text-right">
              Healing with Wisdom, Science, and Compassion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
