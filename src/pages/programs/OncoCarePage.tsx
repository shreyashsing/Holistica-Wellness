
import { Shield, CheckCircle, Clock, Users, Star, Play, Heart, Brain, User, Phone, Mail, MapPin, ArrowRight, Leaf, Target, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const OncoCarePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/man-lifestyle-background-relax-grass-carefree.jpg)"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-600/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl">
                <Shield className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Hope, Healing & Health: A New Path for Cancer Care
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              An Integrative Cancer Care Program combining medical science with ancient wisdom, emotional healing, and personalized nutrition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://calendly.com/drdharmeshshah/consultation"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" size="xl" className="bg-white text-black hover:bg-white/90">
                  Start Your Healing Journey
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About the Program */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Integrative Care is the Future of Cancer Recovery
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Cancer doesn't grow in isolation. It grows in the body's ecosystem — your immunity, stress, nutrition, and inner environment all matter. Our program goes beyond just eliminating cancer — we transform your biology and mindset from within.
              </p>
              <Button variant="healing" size="lg">
                Learn More About Our Approach
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              <img 
                src="/lovable-uploads/4a42449c-6c09-4a43-9d95-13bbdd204cb3.png" 
                alt="Holistica World Logo" 
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-r from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              A Fully Guided Healing Journey
            </h2>
            <p className="text-xl text-muted-foreground">
              Your personalized path to comprehensive cancer care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                step: "1",
                title: "Initial Consultation",
                description: "Health assessment, prakruti profiling, and emotional baseline",
                icon: <User className="h-6 w-6" />
              },
              {
                step: "2",
                title: "Meet Your Team",
                description: "Assigned Integrative Doctor, Ayurveda specialist, Therapist, Yoga & Nutrition Coach",
                icon: <Users className="h-6 w-6" />
              },
              {
                step: "3",
                title: "Start Treatment",
                description: "Begin your healing plan: therapies, mind-body work, diet & herbs",
                icon: <Heart className="h-6 w-6" />
              },
              {
                step: "4",
                title: "Monthly Review",
                description: "Your plan evolves with you, every step of the way",
                icon: <Target className="h-6 w-6" />
              },
              {
                step: "5",
                title: "Post-Program Support",
                description: "We're with you even after it ends — 1 month of extended care",
                icon: <Shield className="h-6 w-6" />
              }
            ].map((step, index) => (
              <Card key={index} className="text-center p-6 border-rose-200 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <div className="mb-3 text-rose-600">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What's Included in the Program
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive care addressing every aspect of your healing journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "1:1 Psychotherapy & Family Therapy",
                icon: <Brain className="h-8 w-8" />,
                description: "Individual and family emotional support"
              },
              {
                title: "Yoga, Breathwork & Sound Healing",
                icon: <Heart className="h-8 w-8" />,
                description: "Mind-body healing practices"
              },
              {
                title: "Personalized Nutrition & Immunity Kit",
                icon: <Leaf className="h-8 w-8" />,
                description: "Custom nutrition and supplement plan"
              },
              {
                title: "Ayurveda + Integrative Medicine",
                icon: <Star className="h-8 w-8" />,
                description: "Ancient wisdom meets modern science"
              },
              {
                title: "Stress & Prakriti Analysis",
                icon: <Target className="h-8 w-8" />,
                description: "Comprehensive stress and constitution assessment"
              },
              {
                title: "Health Retreats + International Conferences",
                icon: <Users className="h-8 w-8" />,
                description: "Immersive healing experiences"
              },
              {
                title: "Habit Challenges & Healing Workshops",
                icon: <Zap className="h-8 w-8" />,
                description: "Transformative lifestyle programs"
              },
              {
                title: "Ongoing Support for 1 Month After",
                icon: <Shield className="h-8 w-8" />,
                description: "Extended care and monitoring"
              }
            ].map((feature, index) => (
              <Card key={index} className="p-6 border-rose-200 hover:shadow-xl transition-all duration-300 group">
                <div className="text-rose-600 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Your Care Team */}
      <section className="py-16 bg-gradient-to-r from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              A Multi-Specialist Team That Cares
            </h2>
            <p className="text-xl text-muted-foreground">
              Expert professionals dedicated to your healing journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Johnson",
                role: "Integrative Medicine Doctor",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
                specialization: "Oncology & Integrative Medicine"
              },
              {
                name: "Dr. Raj Patel",
                role: "Ayurveda Specialist",
                image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face",
                specialization: "Panchakarma & Herbal Medicine"
              },
              {
                name: "Dr. Maria Rodriguez",
                role: "Psychologist",
                image: "https://images.unsplash.com/photo-1594824811330-df6b9e5e0e8d?w=300&h=300&fit=crop&crop=face",
                specialization: "Cancer Psychology & Family Therapy"
              },
              {
                name: "Dr. Lisa Chen",
                role: "Nutritionist",
                image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=300&fit=crop&crop=face",
                specialization: "Clinical Nutrition & Immunity"
              },
              {
                name: "Yogi Ananda",
                role: "Yoga Coach",
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face",
                specialization: "Therapeutic Yoga & Breathwork"
              },
              {
                name: "Michael Thompson",
                role: "Health Coach & Care Manager",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
                specialization: "Patient Care Coordination"
              }
            ].map((member, index) => (
              <Card key={index} className="p-6 border-rose-200 hover:shadow-xl transition-all duration-300 text-center">
                <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-rose-600 font-medium mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.specialization}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Healing Stories That Inspire
            </h2>
            <p className="text-xl text-muted-foreground">
              Real experiences from patients who found hope through our program
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                quote: "I learned to love life again. The program changed how I see my body, my fear, and my strength.",
                author: "Patient, 43",
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop",
                outcome: "Found inner peace and strength"
              },
              {
                quote: "My father found real peace through this journey. It gave him confidence and control.",
                author: "Family Member",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
                outcome: "Family healing and support"
              }
            ].map((story, index) => (
              <Card key={index} className="border-rose-200 hover:shadow-xl transition-all duration-300">
                <div className="relative h-32 overflow-hidden">
                  <img 
                    src={story.image} 
                    alt="Success story"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 italic text-lg">"{story.quote}"</p>
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-rose-600">- {story.author}</p>
                    <Badge variant="secondary" className="bg-rose-50 text-rose-800">
                      {story.outcome}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-r from-rose-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              You May Be Wondering…
            </h2>
            <p className="text-xl text-muted-foreground">
              Common questions about our integrative cancer care program
            </p>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What makes this different from regular cancer treatment?</AccordionTrigger>
              <AccordionContent>
                Our program complements conventional cancer treatment by addressing the whole person - mind, body, and spirit. We focus on strengthening your immune system, managing stress, optimizing nutrition, and providing emotional support throughout your journey.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can I join this alongside my hospital treatments?</AccordionTrigger>
              <AccordionContent>
                Absolutely! Our integrative approach is designed to work alongside your conventional medical treatments. We coordinate with your oncology team to ensure all treatments complement each other safely and effectively.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Are the therapies natural?</AccordionTrigger>
              <AccordionContent>
                Yes, we use natural therapies including Ayurveda, yoga, meditation, breathwork, and nutritional interventions. All treatments are evidence-based and administered by qualified practitioners.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>What if I'm in remission?</AccordionTrigger>
              <AccordionContent>
                Our program is beneficial for all stages of the cancer journey, including remission. We help strengthen your immune system, reduce recurrence risk, and improve overall quality of life.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Is this available online or in-person?</AccordionTrigger>
              <AccordionContent>
                We offer both in-person sessions at our center and online consultations. Many of our therapies can be effectively delivered remotely, while others require in-person visits.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-rose-500 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            You Deserve A Holistic Path to Healing
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Don't just treat the disease — heal the whole you. Let us walk beside you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-rose-600 hover:bg-white/90">
                Book a Free Call
              </Button>
            </a>
            {/* <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Join the Program
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OncoCarePage;
