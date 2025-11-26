
import { Heart, CheckCircle, Clock, Users, Star, Play, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FertilityPage = () => {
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
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/80 to-rose-600/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl">
                <Heart className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="text-sm font-medium text-white/80 mb-4">SACRED FERTILITY PROGRAM</div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              SoulGenesis – Fertility Program
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              A sacred preconception journey preparing couples for conscious conception through holistic mind-body-spirit alignment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="xl" className="bg-white text-pink-600 hover:bg-white/90">
                Begin Your Sacred Journey
              </Button>
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
                Watch Program Overview
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview with Images */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Sacred Journey to Parenthood
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                SoulGenesis is more than a fertility program—it's a transformative journey that prepares couples emotionally, physically, and energetically for conscious conception. We honor the sacred nature of creating life while addressing the root causes of fertility challenges through ancient wisdom and modern science.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-pink-600 flex-shrink-0" />
                  <span className="text-foreground">Holistic preconception preparation for both partners</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-pink-600 flex-shrink-0" />
                  <span className="text-foreground">Emotional and energetic fertility optimization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-pink-600 flex-shrink-0" />
                  <span className="text-foreground">Integration with IVF and conventional treatments</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-pink-600 flex-shrink-0" />
                  <span className="text-foreground">Ancestral healing and generational preparation</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" 
                alt="Couple meditation for fertility" 
                className="rounded-lg shadow-soft"
              />
              <img 
                src="https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=400&h=300&fit=crop" 
                alt="Peaceful nature setting" 
                className="rounded-lg shadow-soft"
              />
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop" 
                alt="Healing herbs and wellness" 
                className="rounded-lg shadow-soft"
              />
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" 
                alt="Sacred ceremony preparation" 
                className="rounded-lg shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-rose-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Watch: Understanding SoulGenesis
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Discover how our comprehensive fertility program addresses the whole person, not just the symptoms
          </p>
          <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
            <div className="aspect-video flex items-center justify-center">
              <Button variant="secondary" size="lg" className="bg-white/90 text-gray-900 hover:bg-white">
                <Play className="mr-2 h-6 w-6" />
                Play Program Overview
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Program Components */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Program Components
            </h2>
            <p className="text-xl text-muted-foreground">
              A 360-degree approach to fertility enhancement and conscious conception
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Hormonal & Lifestyle Diagnostics",
                description: "Comprehensive hormone panels, nutrient testing, and lifestyle assessments to identify underlying imbalances affecting fertility",
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop",
                details: [
                  "Complete hormone panel (FSH, LH, AMH, Progesterone, Testosterone)",
                  "Thyroid function and autoimmune markers",
                  "Nutrient deficiency analysis",
                  "Toxin exposure assessment",
                  "Stress hormone evaluation"
                ]
              },
              {
                title: "Emotional Deconditioning & Heart-Womb Coherence",
                description: "Deep emotional work to release fertility blocks, trauma, and create coherence between heart and reproductive system",
                image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
                details: [
                  "Subconscious fertility block clearing",
                  "Trauma-informed reproductive healing",
                  "Heart Rate Variability training for womb coherence",
                  "Emotional Freedom Technique (EFT) sessions",
                  "Relationship and intimacy counseling"
                ]
              },
              {
                title: "Fertility Yoga & Movement Therapy",
                description: "Specialized yoga sequences and movement practices designed to enhance reproductive health and energy flow",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=300&fit=crop",
                details: [
                  "Fertility-focused yoga sequences",
                  "Pelvic floor strengthening and release",
                  "Breathwork for reproductive health",
                  "Dance and movement therapy",
                  "Partner yoga for connection"
                ]
              },
              {
                title: "Ancestral Healing & Generational Preparation",
                description: "Healing ancestral patterns and preparing the energetic lineage for the incoming soul",
                image: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=500&h=300&fit=crop",
                details: [
                  "Family constellation therapy",
                  "Ancestral trauma healing",
                  "Generational pattern clearing",
                  "Soul preparation ceremonies",
                  "Legacy intention setting"
                ]
              }
            ].map((component, index) => (
              <Card key={index} className="border-pink-200 hover:shadow-xl transition-all duration-300 group overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={component.image} 
                    alt={component.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-2">{component.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">{component.description}</p>
                  <ul className="space-y-2">
                    {component.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-pink-600 flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories with Images */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Sacred Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              Celebrating the miracle of conscious conception and healthy pregnancies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah & Michael",
                age: "Ages 34 & 36",
                story: "After 3 years of trying and 2 failed IVF cycles, we joined SoulGenesis. The emotional healing work was transformative. We conceived naturally 4 months into the program.",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
                outcome: "Natural conception after emotional healing"
              },
              {
                name: "Priya & David",
                age: "Ages 38 & 40",
                story: "The ancestral healing component revealed generational fertility patterns we never knew existed. Combined with the hormonal optimization, our third IVF was successful.",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
                outcome: "Successful IVF with program support"
              },
              {
                name: "Lisa & James",
                age: "Ages 29 & 31",
                story: "We thought we were healthy, but SoulGenesis revealed subtle imbalances. The heart-womb coherence practices changed everything. Our baby was born healthy and calm.",
                image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
                outcome: "Healthy pregnancy and birth"
              }
            ].map((story, index) => (
              <Card key={index} className="border-pink-200 hover:shadow-xl transition-all duration-300">
                <div className="relative h-32 overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={`${story.name} success story`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-pink-600">{story.name}</h3>
                    <p className="text-sm text-muted-foreground">{story.age}</p>
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{story.story}"</p>
                  <div className="bg-pink-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-pink-800">{story.outcome}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your 6-Month Sacred Journey
            </h2>
            <p className="text-xl text-muted-foreground">
              A structured path to conception readiness and fertility optimization
            </p>
          </div>
          
          <div className="space-y-8">
            {[
              {
                month: "Month 1-2",
                title: "Foundation & Assessment",
                activities: ["Comprehensive diagnostics", "Emotional intake", "Program orientation", "Initial detox protocols"]
              },
              {
                month: "Month 3-4",
                title: "Deep Healing & Optimization",
                activities: ["Ancestral healing work", "Hormone balancing", "Fertility yoga practice", "Nutritional optimization"]
              },
              {
                month: "Month 5-6",
                title: "Integration & Conception Readiness",
                activities: ["Heart-womb coherence mastery", "Final health optimization", "Conception timing guidance", "Ongoing support transition"]
              }
            ].map((phase, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="bg-pink-50 p-6 rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-sm font-medium text-pink-600">{phase.month}</span>
                      <h3 className="text-xl font-bold text-foreground">{phase.title}</h3>
                    </div>
                    <ul className="grid grid-cols-2 gap-2">
                      {phase.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-pink-600 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment & Support */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Program Investment</h2>
              <div className="bg-white p-6 rounded-lg shadow-soft mb-6">
                <h3 className="text-xl font-bold text-pink-600 mb-4">Complete SoulGenesis Program</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                    <span>6-month comprehensive program</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                    <span>All diagnostic testing included</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                    <span>Weekly 1:1 sessions</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                    <span>24/7 program support</span>
                  </li>
                </ul>
                <Button className="w-full bg-pink-600 hover:bg-pink-700">
                  Schedule Consultation
                </Button>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Ongoing Support</h2>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-soft">
                  <h4 className="font-semibold text-foreground mb-2">Pregnancy Support</h4>
                  <p className="text-muted-foreground text-sm">Continued guidance throughout pregnancy journey</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-soft">
                  <h4 className="font-semibold text-foreground mb-2">Community Access</h4>
                  <p className="text-muted-foreground text-sm">Lifetime access to SoulGenesis community</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-soft">
                  <h4 className="font-semibold text-foreground mb-2">Follow-up Sessions</h4>
                  <p className="text-muted-foreground text-sm">Quarterly check-ins for ongoing optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Sacred Fertility Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Take the first step towards conscious conception and prepare your whole being for parenthood
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" className="bg-white text-pink-600 hover:bg-white/90">
              Schedule Free Consultation
            </Button>
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Download Program Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FertilityPage;
