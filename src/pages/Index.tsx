import { ArrowRight, Heart, Users, Award, CheckCircle, Stethoscope, Flower2, User, Shield, Zap, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import PatientTestimonials from "@/components/PatientTestimonials";
import FlagshipCenterGallery from "@/components/FlagshipCenterGallery";
const Index = () => {
  return <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
      }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 via-blue-700/75 to-purple-800/80"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex justify-center lg:justify-start mb-8">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                  <Heart className="h-12 w-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Where Modern Medicine Meets{" "}
                <span className="text-cyan-200 drop-shadow-lg">Ancient Wisdom for Complete Well-being</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">Experience Transformative Health care at Holistica World — Where Modern Medicine, Ayurveda, and Complimentary Therapies Unite for Root-Cause, Preventive, and Personalized Care.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="https://calendly.com/drdharmeshshah/consultation" target="_blank" rel="noopener noreferrer">
                  <Button size="xl" className="shadow-2xl bg-white text-teal-700 hover:bg-cyan-50 border-none">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Your Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src="/man-lifestyle-background-relax-grass-carefree.jpg" alt="Holistic healing environment" className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                  <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Ayurvedic treatment" className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="space-y-4 mt-8">
                  <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Meditation and wellness" className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                  <img src="/health-life-medical-exercise-concept.jpg" alt="Modern medical facility" className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-cyan-200 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute top-40 right-16 w-6 h-6 bg-white rounded-full opacity-30 animate-bounce" style={{
        animationDelay: "1s"
      }}></div>
        <div className="absolute bottom-20 left-20 w-3 h-3 bg-teal-200 rounded-full opacity-30 animate-bounce" style={{
        animationDelay: "2s"
      }}></div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Trusted by Leading Healthcare Publications</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-all duration-300">
              <img src="/lovable-uploads/4e5fb270-d3b4-4ba1-946b-61b526a4ab71.png" alt="The Times of India" className="h-10 w-auto" />
            </div>
            <div className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-all duration-300">
              <img src="/lovable-uploads/d8c07744-1cd3-40d7-9040-c55c6e5c2563.png" alt="Hindustan Times" className="h-10 w-auto" />
            </div>
            <div className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-all duration-300">
              <img src="/lovable-uploads/e9415fb0-c897-4d6a-a52b-0166fb36f98d.png" alt="Forbes" className="h-10 w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Center Gallery */}
      <FlagshipCenterGallery />

      {/* Our Unique Approach */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Holistica World Difference
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our revolutionary three-pillar approach addresses the root cause of health issues, 
              not just symptoms, for lasting transformation and optimal wellbeing.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-teal-200 hover:shadow-2xl transition-all duration-300 group bg-white">
              <CardHeader>
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Stethoscope className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl text-teal-700">Advanced Medicine</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  State-of-the-art diagnostics, precision treatments, and evidence-based protocols 
                  using the latest medical technology and research.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-purple-200 hover:shadow-2xl transition-all duration-300 group bg-white">
              <CardHeader>
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Flower2 className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl text-purple-700">Ancient Ayurveda</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  5,000 years of Vedic healing wisdom through Panchakarma, herbal medicine, 
                  and personalized constitutional treatments.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-orange-200 hover:shadow-2xl transition-all duration-300 group bg-white">
              <CardHeader>
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <User className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl text-orange-700">Holistic Therapies</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  Yoga therapy, meditation, counseling, and lifestyle medicine for 
                  complete mind-body-spirit wellness and emotional balance.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Specialties Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Transform Your Health Journey
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive solutions for lifestyle diseases and chronic conditions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{
            title: "Diabetes Reversal",
            desc: "Naturally reverse Type 2 diabetes with our proven protocol",
            href: "/specialties/diabetes",
            icon: Shield,
            color: "from-green-500 to-emerald-600"
          }, {
            title: "Heart Health",
            desc: "Restore cardiovascular wellness without dependency on medications",
            href: "/specialties/hypertension",
            icon: Heart,
            color: "from-red-500 to-pink-600"
          }, {
            title: "Mental Wellness",
            desc: "Holistic healing for anxiety, depression, and emotional balance",
            href: "/specialties/mental-health",
            icon: Zap,
            color: "from-blue-500 to-indigo-600"
          }, {
            title: "PCOD/PCOS Care",
            desc: "Natural hormonal balance and fertility restoration",
            href: "/specialties/pcod",
            icon: Flower2,
            color: "from-purple-500 to-violet-600"
          }, {
            title: "Weight Freedom",
            desc: "Sustainable weight loss addressing root metabolic causes",
            href: "/specialties/obesity",
            icon: Users,
            color: "from-orange-500 to-yellow-600"
          }, {
            title: "Sleep Restoration",
            desc: "Natural solutions for deep, restorative sleep patterns",
            href: "/specialties/insomnia",
            icon: Star,
            color: "from-teal-500 to-cyan-600"
          }].map((specialty, index) => {
            const IconComponent = specialty.icon;
            return <Link key={index} to={specialty.href} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100">
                  <div className={`w-12 h-12 bg-gradient-to-r ${specialty.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-teal-700 transition-colors">
                    {specialty.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{specialty.desc}</p>
                  <div className="flex items-center text-teal-600 group-hover:translate-x-2 transition-transform">
                    <span className="text-sm font-medium">Learn More</span>
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </Link>;
          })}
          </div>
        </div>
      </section>

      {/* Success Statistics */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Proven Results That Speak
            </h2>
            <p className="text-xl text-white/90">
              Real transformations from our integrative healing approach
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-5xl font-bold text-white">5000+</div>
              <div className="text-white/80 text-lg">Lives Transformed</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-bold text-white">15+</div>
              <div className="text-white/80 text-lg">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-bold text-white">95%</div>
              <div className="text-white/80 text-lg">Success Rate</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-bold text-white">20+</div>
              <div className="text-white/80 text-lg">Healing Modalities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Success Stories */}
      <PatientTestimonials showTitle={true} maxItems={6} />

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-teal-700 via-blue-800 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Your Transformation Starts Today
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Join thousands who have discovered the power of integrative healing. 
            Take the first step towards optimal health and lasting wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="https://calendly.com/drdharmeshshah/consultation" target="_blank" rel="noopener noreferrer">
              <Button size="xl" className="bg-white text-teal-700 hover:bg-cyan-50 shadow-2xl transform hover:scale-105 transition-all duration-300">
                <Calendar className="mr-2 h-6 w-6" />
                Schedule Your Consultation
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
            {/* <Link to="/patient-stories">
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/20 transform hover:scale-105 transition-all duration-300">
                Read Success Stories
              </Button>
            </Link> */}
          </div>
        </div>
      </section>
    </div>;
};
export default Index;