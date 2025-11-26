
import { Clock, Heart, Brain, Zap, Shield, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import PatientTestimonials from "@/components/PatientTestimonials";

const LongevityOptimizationPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600/80 via-orange-600/80 to-red-700/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex justify-center lg:justify-start mb-8">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
                  <Clock className="h-12 w-12 text-white" />
                </div>
              </div>
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
                Longevity Program
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Longevity Optimization
              </h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                Comprehensive program for healthy aging, enhanced vitality, and optimal healthspan 
                combining cutting-edge anti-aging science with traditional Ayurvedic practices.
              </p>
              <a 
                href="https://calendly.com/drdharmeshshah/consultation" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="xl" className="bg-white text-orange-700 hover:bg-orange-50">
                  Start Your Longevity Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Healthy aging and longevity" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Science of Longevity */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Redefining Aging: From Surviving to Thriving
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Aging is not just about adding years to your life—it's about adding life to your years. 
                Our Longevity Optimization Program focuses on extending your healthspan, not just lifespan, 
                ensuring you remain vibrant, energetic, and mentally sharp throughout your golden years.
              </p>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8 mb-6">
                <h3 className="text-2xl font-bold text-amber-700 mb-4">
                  The Longevity Revolution
                </h3>
                <p className="text-lg text-gray-700 mb-4">
                  Recent scientific breakthroughs have revealed that we can influence how we age at the 
                  cellular level. Through targeted interventions in lifestyle, nutrition, stress management, 
                  and cellular optimization, we can slow down and even reverse many markers of aging.
                </p>
                <p className="text-lg text-gray-700">
                  Combined with ancient Ayurvedic principles of Rasayana (rejuvenation therapy), our program 
                  offers a comprehensive approach to healthy longevity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Benefits */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Your Longevity Transformation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience comprehensive rejuvenation across all dimensions of health and vitality
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Cellular Rejuvenation",
                description: "Optimize mitochondrial function and cellular energy production",
                icon: Zap,
                color: "from-yellow-500 to-amber-600"
              },
              {
                title: "Cognitive Enhancement",
                description: "Maintain sharp memory, focus, and mental clarity",
                icon: Brain,
                color: "from-purple-500 to-indigo-600"
              },
              {
                title: "Cardiovascular Optimization",
                description: "Strengthen heart health and improve circulation",
                icon: Heart,
                color: "from-red-500 to-pink-600"
              },
              {
                title: "Immune Strengthening",
                description: "Boost natural immunity and disease resistance",
                icon: Shield,
                color: "from-green-500 to-emerald-600"
              },
              {
                title: "Hormonal Balance",
                description: "Optimize hormone levels for sustained vitality",
                icon: Star,
                color: "from-blue-500 to-cyan-600"
              },
              {
                title: "Physical Vitality",
                description: "Maintain strength, flexibility, and energy",
                icon: Clock,
                color: "from-orange-500 to-red-600"
              }
            ].map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="p-6 border-amber-200 hover:shadow-xl transition-all duration-300">
                  <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-amber-700 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Comprehensive Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              The Holistica World Longevity Protocol
            </h2>
            <p className="text-xl text-gray-600">
              A scientifically-backed, holistically-designed approach to optimal aging
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 border-amber-200 hover:shadow-xl transition-all duration-300">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-amber-700">Advanced Assessment & Interventions</CardTitle>
                <CardDescription>Comprehensive evaluation and targeted treatments:</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Comprehensive biological age assessment",
                    "Advanced biomarker analysis and tracking",
                    "Genetic testing for longevity factors",
                    "Telomere length analysis and optimization",
                    "Hormone replacement therapy (when needed)",
                    "Cellular regeneration therapies",
                    "Advanced detoxification protocols",
                    "Micronutrient optimization"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 border-orange-200 hover:shadow-xl transition-all duration-300">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-orange-700">Lifestyle & Wellness Integration</CardTitle>
                <CardDescription>Holistic approaches for sustainable longevity:</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Personalized longevity nutrition plans",
                    "Ayurvedic Rasayana (rejuvenation) therapies",
                    "Stress management and meditation practices",
                    "Optimized exercise and movement protocols",
                    "Sleep optimization strategies",
                    "Social connection and purpose coaching",
                    "Environmental toxin reduction",
                    "Mindfulness and mental health support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Ayurvedic Advantage */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Ancient Wisdom Meets Modern Science
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Ayurveda has been studying longevity for over 5,000 years through the concept of Rasayana - 
                the science of rejuvenation. Our program integrates these time-tested principles with 
                cutting-edge longevity research to create a truly comprehensive approach.
              </p>
              <div className="space-y-4">
                {[
                  "Ojas (vital essence) enhancement",
                  "Panchakarma for cellular detoxification",
                  "Constitutional optimization (Prakriti balancing)",
                  "Herbal formulations for longevity",
                  "Meditation and yoga for mind-body integration"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Star className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68e71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Ayurvedic longevity practices" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Program Phases */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Your Longevity Journey
            </h2>
            <p className="text-xl text-gray-600">
              A structured approach to transforming how you age
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                phase: "Phase 1",
                title: "Assessment & Foundation",
                duration: "Weeks 1-4",
                description: "Comprehensive testing, baseline establishment, and initial interventions",
                color: "border-amber-200 bg-amber-50"
              },
              {
                phase: "Phase 2", 
                title: "Active Optimization",
                duration: "Weeks 5-16",
                description: "Intensive treatments, lifestyle modifications, and continuous monitoring",
                color: "border-orange-200 bg-orange-50"
              },
              {
                phase: "Phase 3",
                title: "Maintenance & Mastery", 
                duration: "Ongoing",
                description: "Long-term sustainability, regular check-ins, and lifestyle mastery",
                color: "border-red-200 bg-red-50"
              }
            ].map((phase, index) => (
              <Card key={index} className={`p-6 ${phase.color} hover:shadow-xl transition-all duration-300`}>
                <div className="text-center">
                  <Badge className="mb-4 bg-gray-800 text-white">{phase.phase}</Badge>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{phase.title}</h3>
                  <p className="text-sm font-medium text-gray-600 mb-4">{phase.duration}</p>
                  <p className="text-gray-700">{phase.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions We Address */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Age-Related Conditions We Address
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive care for healthy aging and vitality enhancement
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Cognitive decline prevention",
              "Age-related metabolic changes",
              "Hormonal imbalances",
              "Cardiovascular aging",
              "Immune system decline",
              "Muscle mass loss (sarcopenia)",
              "Bone density reduction",
              "Sleep quality deterioration",
              "Skin aging and cellular damage",
              "Energy and vitality decline",
              "Chronic inflammation",
              "Oxidative stress accumulation"
            ].map((condition, index) => (
              <Card key={index} className="p-4 border-amber-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
                  <p className="text-gray-700 font-medium">{condition}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <PatientTestimonials specialtyFilter="longevity" maxItems={4} />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-orange-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Age Gracefully. Live Vibrantly.
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Don't just add years to your life—add life to your years. Start your longevity 
            optimization journey today and discover what it means to age with vitality, wisdom, and grace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="xl" className="bg-white text-amber-700 hover:bg-amber-50">
                Schedule Your Assessment
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </a>
            <Link to="/patient-stories">
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
                Read Success Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LongevityOptimizationPage;
