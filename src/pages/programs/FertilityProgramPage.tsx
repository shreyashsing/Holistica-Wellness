
import { Heart, Baby, Users, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import PatientTestimonials from "@/components/PatientTestimonials";

const FertilityProgramPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-pink-600/80 via-rose-600/80 to-purple-700/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex justify-center lg:justify-start mb-8">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
                  <Heart className="h-12 w-12 text-white" />
                </div>
              </div>
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
                Fertility Program
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                SOULGENESIS
              </h1>
              <p className="text-2xl text-pink-100 mb-4 italic">
                "Inviting Soul. Shaping Life."
              </p>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                A soul-centered journey of conscious conception, emotional alignment, 
                and sacred parenting that transforms the way you bring life into this world.
              </p>
              <a 
                href="https://calendly.com/drdharmeshshah/consultation" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="xl" className="bg-white text-pink-700 hover:bg-pink-50">
                  Begin Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Conscious parenting and fertility" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Sacred Question */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              What if bringing a child wasn't left to chance—but to conscious choice?
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                In most homes, conception happens by default, not design. Pregnancy continues with fragmented 
                awareness—coping with discomforts, hormones, and chaos. The first year after birth? It's survival 
                mode—nurturing physical needs, managing sleep cycles, and guessing what the baby might need.
              </p>
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-8 mb-6">
                <p className="text-2xl font-bold text-pink-700 mb-4">
                  But here's what no one tells us:
                </p>
                <p className="text-xl text-gray-800 font-semibold">
                  90% of a child's brain develops in the first year of life.
                </p>
                <p className="text-lg text-gray-600 mt-4">
                  This is the most powerful window to shape the neurobiology, resilience, 
                  and future potential of a human being.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The SOULGENESIS Approach */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              The SOULGENESIS Promise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              SOULGENESIS is a scientifically crafted, spiritually aligned program that prepares 
              couples not just to conceive, but to receive a soul—with reverence, responsibility, and readiness.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Emotional Stability",
                description: "Deep healing for both partners to create optimal emotional environment",
                icon: Heart
              },
              {
                title: "Conscious Conception",
                description: "Increased chances of mindful, intentional conception",
                icon: Star
              },
              {
                title: "Soul Connection",
                description: "Deep bond between parents and incoming soul",
                icon: Users
              },
              {
                title: "Enhanced Development",
                description: "Optimal neurobiological development in your child",
                icon: Baby
              },
              {
                title: "Sacred Parenting",
                description: "A blueprint for lifelong conscious parenting",
                icon: CheckCircle
              },
              {
                title: "Legacy Creation",
                description: "Building a foundation of happiness for generations",
                icon: ArrowRight
              }
            ].map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="p-6 border-pink-200 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-pink-700 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Who Is SOULGENESIS For?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                "Couples planning to conceive mindfully",
                "Those with fertility challenges seeking holistic support",
                "Women healing from IVF failures or pregnancy loss",
                "Men wanting to become emotionally available fathers",
                "Anyone ready to invite a soul into a higher vibration family"
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-pink-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-pink-700 mb-4">
                Why This Matters
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                The foundation of a child's life is not built after birth. It begins in the energetic 
                invitation of the soul, in the emotional climate of the womb, and in the first 12 months 
                of nurturing presence.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With SOULGENESIS, you shift from accident to alignment, from chaos to connection, 
                from reactivity to sacred responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Comprehensive Approach */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Holistic Approach
            </h2>
            <p className="text-xl text-gray-600">
              Combining ancient wisdom with modern science for conscious conception
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 border-pink-200 hover:shadow-xl transition-all duration-300">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-pink-700">Treatment Methods</CardTitle>
                <CardDescription>Our comprehensive approach includes:</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Comprehensive fertility assessment for both partners",
                    "Hormonal balance optimization through Ayurveda",
                    "Emotional healing and trauma release therapy",
                    "Nutritional counseling for optimal fertility",
                    "Energy healing and chakra balancing",
                    "Meditation and mindfulness practices",
                    "Lifestyle optimization for conception",
                    "Sacred parenting preparation"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-pink-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 border-purple-200 hover:shadow-xl transition-all duration-300">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-purple-700">Conditions We Address</CardTitle>
                <CardDescription>Supporting various fertility challenges:</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Unexplained infertility",
                    "PCOS/PCOD related fertility issues",
                    "Hormonal imbalances affecting conception",
                    "Emotional blocks to pregnancy",
                    "Recurrent pregnancy loss",
                    "Male fertility optimization",
                    "Pre-conception detoxification",
                    "Post-IVF emotional support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <PatientTestimonials specialtyFilter="fertility" maxItems={4} />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            A Gift to Generations Yet to Come
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            SOULGENESIS is not just a program. It is a soul agreement, a blueprint for legacy, 
            and a promise to raise conscious, emotionally balanced children.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="xl" className="bg-white text-pink-700 hover:bg-pink-50">
                Schedule Your Consultation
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

export default FertilityProgramPage;
