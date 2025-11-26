
import { Mountain, Heart, Users, Star, CheckCircle, ArrowRight, Calendar, MapPin, Clock, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const HealthRetreatsPage = () => {
  const retreats = [
    {
      name: "SoulGenesis Retreat",
      subtitle: "Conscious Conception & Sacred Parenting",
      duration: "2 Days",
      price: "₹11,000",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "A transformative journey for couples preparing for mindful conception and sacred parenting. Includes fertility optimization, emotional healing, and spiritual alignment.",
      includes: [
        "Fertility assessment and optimization",
        "Emotional healing sessions",
        "Meditation and mindfulness practices",
        "Ayurvedic treatments for reproductive health",
        "Sacred parenting preparation",
        "Nutritional counseling for fertility"
      ],
      ideal: "Couples planning conception, those with fertility challenges, and anyone seeking conscious parenting preparation"
    },
    {
      name: "Longevity Retreat",
      subtitle: "Anti-Aging & Vitality Enhancement",
      duration: "5 Days",
      price: "₹2,00,000",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "An intensive program combining cutting-edge longevity science with ancient Ayurvedic wisdom for optimal aging and enhanced vitality.",
      includes: [
        "Comprehensive biological age assessment",
        "Advanced biomarker analysis",
        "Panchakarma detoxification",
        "Personalized nutrition and supplement protocols",
        "Hormone optimization therapy",
        "Cellular regeneration treatments",
        "Stress management and meditation",
        "Customized exercise protocols"
      ],
      ideal: "Individuals seeking healthy aging, those concerned about age-related decline, and anyone wanting to optimize their healthspan"
    },
    {
      name: "Sacred Union Retreat",
      subtitle: "Relationship Healing & Conscious Partnership",
      duration: "3 Days", 
      price: "Contact for Pricing",
      image: "https://images.unsplash.com/photo-1559941855-dd3817a2170d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "A transformative experience for married couples to deepen their connection, heal relationship wounds, and create conscious partnership.",
      includes: [
        "Couples therapy and communication training",
        "Emotional healing and trauma release",
        "Sacred intimacy workshops",
        "Ayurvedic treatments for stress relief",
        "Meditation and mindfulness for couples",
        "Relationship visioning exercises",
        "Energy healing sessions",
        "Romantic renewal experiences"
      ],
      ideal: "Married couples seeking deeper connection, those working through relationship challenges, and couples wanting to enhance intimacy"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/90 via-teal-700/85 to-cyan-800/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl">
                <Mountain className="h-12 w-12 text-white" />
              </div>
            </div>
            <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 text-lg px-6 py-2">
              Health Retreats
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Transformative Healing Retreats
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
              Immersive wellness experiences that combine healing, learning, and transformation 
              in serene, nurturing environments designed for deep healing and renewal.
            </p>
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="xl" className="bg-white text-teal-700 hover:bg-cyan-50 shadow-2xl">
                <Calendar className="mr-2 h-6 w-6" />
                Book Your Retreat Experience
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Our Retreats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Our Retreats Are Different
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our retreats go beyond temporary relaxation to create lasting transformation through 
              deep healing, practical tools, and ongoing support.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Holistic Integration",
                description: "Combining modern medicine, Ayurveda, and spiritual practices",
                icon: Heart,
                color: "text-red-600 bg-red-50"
              },
              {
                title: "Expert Guidance",
                description: "Led by experienced doctors and certified healing practitioners",
                icon: Star,
                color: "text-yellow-600 bg-yellow-50"
              },
              {
                title: "Personalized Approach",
                description: "Customized treatments based on individual needs and goals",
                icon: Users,
                color: "text-blue-600 bg-blue-50"
              },
              {
                title: "Lasting Results",
                description: "Tools and practices you can continue at home for ongoing benefits",
                icon: CheckCircle,
                color: "text-green-600 bg-green-50"
              }
            ].map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="text-center border-gray-200 hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Retreat Offerings */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Choose Your Transformation Journey
            </h2>
            <p className="text-xl text-gray-600">
              Each retreat is carefully designed to address specific areas of health and wellness
            </p>
          </div>
          
          <div className="space-y-12">
            {retreats.map((retreat, index) => (
              <Card key={index} className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className={`grid grid-cols-1 ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'} gap-0`}>
                  {index % 2 === 0 ? (
                    <>
                      <div className="relative h-64 lg:h-full">
                        <img 
                          src={retreat.image} 
                          alt={retreat.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 space-y-2">
                          <Badge className="bg-teal-600 text-white">{retreat.duration}</Badge>
                          <Badge className="bg-green-600 text-white">{retreat.price}</Badge>
                        </div>
                      </div>
                      <div className="p-8 lg:p-12">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{retreat.name}</h3>
                        <p className="text-lg text-teal-600 mb-4 font-medium">{retreat.subtitle}</p>
                        <p className="text-gray-600 mb-6 leading-relaxed">{retreat.description}</p>
                        
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-gray-900 mb-3">What's Included:</h4>
                          <div className="grid grid-cols-1 gap-2">
                            {retreat.includes.slice(0, 4).map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="h-4 w-4 text-teal-600 mt-1 flex-shrink-0" />
                                <span className="text-sm text-gray-600">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mb-6">
                          <p className="text-sm text-gray-600"><strong>Ideal for:</strong> {retreat.ideal}</p>
                        </div>
                        
                        <a 
                          href="https://calendly.com/drdharmeshshah/consultation" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button className="bg-teal-600 hover:bg-teal-700">
                            Book This Retreat
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-8 lg:p-12 order-2 lg:order-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{retreat.name}</h3>
                        <p className="text-lg text-teal-600 mb-4 font-medium">{retreat.subtitle}</p>
                        <p className="text-gray-600 mb-6 leading-relaxed">{retreat.description}</p>
                        
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-gray-900 mb-3">What's Included:</h4>
                          <div className="grid grid-cols-1 gap-2">
                            {retreat.includes.slice(0, 4).map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="h-4 w-4 text-teal-600 mt-1 flex-shrink-0" />
                                <span className="text-sm text-gray-600">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mb-6">
                          <p className="text-sm text-gray-600"><strong>Ideal for:</strong> {retreat.ideal}</p>
                        </div>
                        
                        <a 
                          href="https://calendly.com/drdharmeshshah/consultation" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button className="bg-teal-600 hover:bg-teal-700">
                            Book This Retreat
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </a>
                      </div>
                      <div className="relative h-64 lg:h-full order-1 lg:order-2">
                        <img 
                          src={retreat.image} 
                          alt={retreat.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 space-y-2">
                          <Badge className="bg-teal-600 text-white">{retreat.duration}</Badge>
                          <Badge className="bg-green-600 text-white">{retreat.price}</Badge>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What to Expect at Our Retreats
            </h2>
            <p className="text-xl text-gray-600">
              A carefully crafted experience designed for deep healing and transformation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Comprehensive Assessment",
                description: "Detailed health evaluation and personalized treatment planning",
                icon: CheckCircle
              },
              {
                title: "Expert-Led Sessions",
                description: "Workshops and treatments by qualified medical professionals",
                icon: Star
              },
              {
                title: "Holistic Treatments",
                description: "Ayurvedic therapies, modern medicine, and alternative healing",
                icon: Heart
              },
              {
                title: "Mindfulness Practices",
                description: "Meditation, yoga, and breathing techniques for inner peace",
                icon: Mountain
              },
              {
                title: "Nutritional Guidance",
                description: "Personalized meal plans and nutritional counseling",
                icon: Users
              },
              {
                title: "Ongoing Support",
                description: "Follow-up care and resources for continued healing at home",
                icon: ArrowRight
              }
            ].map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="p-6 text-center border-gray-200 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking Information */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-cyan-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Begin Your Retreat Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Book a consultation to discuss which retreat is right for you and your healing goals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Calendar className="h-6 w-6 text-teal-600" />
                <span className="text-gray-700">Flexible scheduling to fit your needs</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-6 w-6 text-teal-600" />
                <span className="text-gray-700">Serene locations for optimal healing</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-6 w-6 text-teal-600" />
                <span className="text-gray-700">Immersive experiences with lasting impact</span>
              </div>
              <div className="flex items-center space-x-3">
                <IndianRupee className="h-6 w-6 text-teal-600" />
                <span className="text-gray-700">Investment in your long-term health and wellness</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-700 to-cyan-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Transform Your Life Through Healing Retreat
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Step away from the everyday and into a space of profound healing, learning, and transformation. 
            Your journey to optimal wellness starts with a single decision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="xl" className="bg-white text-teal-700 hover:bg-cyan-50 shadow-2xl">
                <Calendar className="mr-2 h-6 w-6" />
                Schedule Your Consultation
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </a>
            {/* <Link to="/about">
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
                Learn About Our Approach
              </Button>
            </Link> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthRetreatsPage;
