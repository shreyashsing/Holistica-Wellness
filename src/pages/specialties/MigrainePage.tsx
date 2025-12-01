
import { Zap, CheckCircle, Users, Target, Heart, TrendingUp, Award, Activity, Brain, Shield } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const MigrainePage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Migraine & Headache Disorders"
        subtitle="Multi-layered intervention addressing all roots of recurring migraines"
        overview="Our migraine and headache program delivers multi-layered interventions addressing vascular, inflammatory, hormonal, and energetic causes, providing lasting relief for chronic sufferers."
        approach={[
          "Trigger Profiling (hormonal, dietary, environmental)",
          "Craniosacral Therapy & Neurovascular Support",
          "Detox & Anti-Inflammatory Herbs",
          "Emotional Release + Energy Healing (Ajna Chakra)"
        ]}
        conditions={[
          "Chronic Migraines",
          "Hormonal Headaches",
          "Cluster Headaches",
          "Stress-Tension Headaches"
        ]}
        icon={<Zap className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-orange-400 to-red-500"
        backgroundImage="/little-girl-holding-hands-ears-t-shirt-looking-annoyed.jpg"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-orange-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE MIGRAINE REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally eliminate migraines through root-cause treatment. 
              Our integrative approach addresses vascular, neurological, and emotional triggers for lasting relief.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/migraine.jpg" 
                alt="Migraine relief" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-orange-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 89.7%</span>
            </div>
            <p className="text-lg font-semibold text-orange-600">[Leading Results in Migraine Treatment]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING LIVES THROUGH MIGRAINE REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 3 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-orange-600 mb-2">80%</div>
                <div className="text-lg font-semibold text-foreground">FREQUENCY REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-orange-600 mb-2">75%</div>
                <div className="text-lg font-semibold text-foreground">INTENSITY REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-orange-600 mb-2">65%</div>
                <div className="text-lg font-semibold text-foreground">MEDICATION REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-orange-600 mb-2">90%</div>
                <div className="text-lg font-semibold text-foreground">QUALITY OF LIFE</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Symptoms & Causes Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-orange-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Severe throbbing headache",
                    "Nausea and vomiting",
                    "Sensitivity to light and sound",
                    "Visual disturbances (aura)",
                    "Dizziness and lightheadedness",
                    "Neck stiffness",
                    "Difficulty concentrating",
                    "Fatigue and weakness",
                    "Mood changes and irritability"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-orange-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Migraines develop from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Vascular dysfunction",
                    "Neurological imbalances",
                    "Hormonal fluctuations",
                    "Food sensitivities",
                    "Environmental triggers",
                    "Chronic stress",
                    "Sleep disorders",
                    "Genetic predisposition"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through comprehensive neurological care.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Our Program Has Highest Success Ratio */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why our program has the highest success ratio?
            </h2>
            <p className="text-xl text-muted-foreground">
              Our program stands out due to three unique selling points (USPs):
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8 shadow-soft border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl text-orange-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Neurological Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive neurological diagnostic tool evaluates trigger patterns, vascular health, 
                  and hormonal factors to identify root causes of migraines for personalized treatment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl text-orange-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Neurological Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based neurology, Ayurveda, Craniosacral therapy, 
                  Energy healing, and Lifestyle interventions for comprehensive migraine treatment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-orange-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl text-orange-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on neurological root causes rather than symptoms, 
                  achieving the highest success rates in migraine elimination and prevention.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              OUR APPROACH - AWARENESS, ANALYSIS, ACTION
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/awareness.jpg" 
                  alt="Neurological assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-orange-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our migraine-focused approach begins with comprehensive neurological awareness using 
                  HEALTH FIRST diagnostic tool. We identify trigger patterns, vascular issues, 
                  and lifestyle factors contributing to migraine episodes.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Brain analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-orange-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our neurological specialists analyze trigger patterns, vascular health, 
                  and hormonal fluctuations to understand your unique migraine profile 
                  and develop targeted treatment strategies for prevention.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Migraine treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-orange-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating neurological therapies, 
                  Ayurvedic treatments, craniosacral therapy, and lifestyle modifications 
                  for sustainable migraine elimination and prevention.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Treatments We Provide */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TREATMENTS WE PROVIDE
            </h2>
            <p className="text-lg text-muted-foreground">
              Our treatments are fully customized for neurological health, addressing migraines through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "TRIGGER PROFILING",
                description: "Comprehensive identification of hormonal, dietary, and environmental triggers causing migraine episodes.",
                image: "/trigger.webp"
              },
              {
                title: "CRANIOSACRAL THERAPY",
                description: "Gentle manual therapy to restore natural rhythm and reduce tension in the craniosacral system.",
                image: "/craniosacral.jpg"
              },
              {
                title: "NEUROVASCULAR SUPPORT",
                description: "Targeted therapies to improve blood flow and reduce vascular inflammation causing migraines.",
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "ANTI-INFLAMMATORY HERBS",
                description: "Ayurvedic herbs and detox protocols to reduce inflammation and support neurological health.",
                image: "/herbss.jpg"
              },
              {
                title: "ENERGY HEALING",
                description: "Chakra balancing and energy work focusing on the Ajna (third eye) chakra for migraine relief.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "STRESS MANAGEMENT",
                description: "Comprehensive stress reduction techniques to address emotional triggers and prevent episodes.",
                image: "/carefree-sportswoman-with-arms-outstretched-standing-cliff-foggy-weather-copy-space.jpg"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-orange-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-orange-600 mb-3">{treatment.title}</h3>
                  <p className="text-muted-foreground">{treatment.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Factors & Parameters */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-orange-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Family history of migraines",
                    "Hormonal fluctuations",
                    "Chronic stress",
                    "Food sensitivities",
                    "Sleep disorders",
                    "Environmental triggers",
                    "Vascular dysfunction",
                    "Neurological imbalances"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-orange-600">PARAMETERS OF MIGRAINE REVERSAL</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Significant frequency reduction (80%)",
                    "Decreased intensity of episodes",
                    "Reduced medication dependence",
                    "Improved trigger management",
                    "Enhanced quality of life",
                    "Better sleep patterns",
                    "Increased daily functionality",
                    "Overall neurological wellness"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{parameter}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            WHO SHOULD ATTEND
          </h2>
          <div className="bg-orange-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-orange-600">Eliminate Migraines</span>, 
              <span className="font-semibold text-orange-600"> Prevent Headache Episodes</span>, and 
              <span className="font-semibold text-orange-600"> Achieve Neurological Wellness</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're suffering from chronic migraines or occasional severe headaches, 
              our program offers transformative solutions for lasting neurological health.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-orange-600 hover:bg-orange-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default MigrainePage;
