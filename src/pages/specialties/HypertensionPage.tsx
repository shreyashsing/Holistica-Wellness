
import { Heart, CheckCircle, Users, Target, Zap, Award, TrendingUp, Activity, Stethoscope, Shield } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const HypertensionPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Hypertension & Cardiovascular Health"
        subtitle="Comprehensive program to restore vascular health and regulate blood pressure naturally"
        overview="Our cardiovascular program is designed to restore vascular health, naturally regulate blood pressure, and address lifestyle-linked cardiac risks. We blend advanced diagnostics with holistic therapies for sustainable heart health."
        approach={[
          "24-hour HRV & BP Mapping",
          "Ayurvedic Cardio-Detox & Rasayana Tonics",
          "Salt Sensitivity & Endothelial Function Tests",
          "Coherence Breathing, Meditation, Cardiac Yoga",
          "Nutraceuticals for Endothelial Repair"
        ]}
        conditions={[
          "Essential Hypertension",
          "Borderline High BP",
          "Stress-Induced Hypertension",
          "Early Cardiovascular Risk Profile"
        ]}
        icon={<Heart className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-red-400 to-pink-500"
        backgroundImage="/top-view-tensiometer-checking-blood-pressure.jpg"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-red-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE HYPERTENSION REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally regulate blood pressure and restore cardiovascular health. 
              Our integrative approach targets root causes of hypertension for sustainable heart wellness.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/hypertension.jpg" 
                alt="Heart health" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 94.7%</span>
            </div>
            <p className="text-lg font-semibold text-red-600">[Leading Results in Cardiovascular Health]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING CARDIOVASCULAR HEALTH THROUGH HYPERTENSION REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 4 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-red-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-red-600 mb-2">&lt;130/80</div>
                <div className="text-lg font-semibold text-foreground">BLOOD PRESSURE</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-red-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-red-600 mb-2">80%</div>
                <div className="text-lg font-semibold text-foreground">MEDICATION REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-red-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-red-600 mb-2">65%</div>
                <div className="text-lg font-semibold text-foreground">WEIGHT REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-red-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-red-600 mb-2">90%</div>
                <div className="text-lg font-semibold text-foreground">STRESS REDUCTION</div>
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
                <CardTitle className="text-2xl text-red-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Persistent headaches",
                    "Shortness of breath",
                    "Nosebleeds",
                    "Chest pain",
                    "Dizziness or lightheadedness",
                    "Blurred vision",
                    "Fatigue",
                    "Irregular heartbeat",
                    "Pounding in chest, neck, or ears"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-red-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Hypertension develops from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Arterial stiffness",
                    "Chronic stress",
                    "Poor diet (high sodium, low potassium)",
                    "Sedentary lifestyle",
                    "Obesity",
                    "Genetic predisposition"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through comprehensive cardiovascular care.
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
            <Card className="p-8 shadow-soft border-red-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl text-red-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Cardiovascular Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive cardiac diagnostic tool evaluates blood pressure patterns, 
                  vascular health, and cardiac risk factors to develop personalized treatment plans.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-red-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl text-red-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Cardiovascular Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based cardiology, Ayurveda, Yoga therapy, 
                  Nutritional interventions, and Stress management for comprehensive heart health.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-red-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl text-red-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on cardiovascular root causes rather than symptoms, 
                  achieving the highest success rates in blood pressure management.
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
                  alt="Cardiac assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-red-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our cardiovascular-focused approach begins with comprehensive cardiac awareness using 
                  HEALTH FIRST diagnostic tool. We identify blood pressure patterns, vascular health, 
                  and lifestyle factors contributing to hypertension.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Heart analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-red-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our cardiac specialists analyze blood pressure trends, arterial stiffness, 
                  and cardiovascular risk markers to understand your unique hypertension profile 
                  and develop targeted treatment strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Cardiac treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-red-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating cardiac therapies, 
                  Ayurvedic cardiovascular treatments, lifestyle modifications, and stress management 
                  for sustainable hypertension reversal.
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
              Our treatments are fully customized for cardiovascular health, addressing hypertension through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "CARDIAC AYURVEDA",
                description: "Traditional Ayurvedic herbs and therapies specifically for cardiovascular health and blood pressure regulation.",
                image: "/cardiac.jpeg"
              },
              {
                title: "COHERENCE BREATHING",
                description: "Specialized breathing techniques to activate the parasympathetic nervous system and reduce blood pressure.",
                image: "/breathe.jpg"
              },
              {
                title: "CARDIAC YOGA",
                description: "Gentle yoga sequences designed specifically for heart health and blood pressure management.",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "NUTRITIONAL THERAPY",
                description: "Heart-healthy nutrition plans focusing on sodium reduction, potassium enhancement, and anti-inflammatory foods.",
                image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "STRESS MANAGEMENT",
                description: "Comprehensive stress reduction techniques including meditation and mindfulness for cardiovascular health.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "EXERCISE THERAPY",
                description: "Supervised cardiovascular exercises and movement therapy for heart strengthening and blood pressure control.",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=80"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-red-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-red-600 mb-3">{treatment.title}</h3>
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
                <CardTitle className="text-2xl text-red-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Age (45+ for men, 55+ for women)",
                    "Family history of hypertension",
                    "Obesity or overweight",
                    "Sedentary lifestyle",
                    "High sodium diet",
                    "Chronic stress",
                    "Smoking and alcohol use",
                    "Diabetes and kidney disease"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-red-600">PARAMETERS OF HYPERTENSION REVERSAL</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Normal blood pressure (&lt;130/80 mmHg)",
                    "Improved arterial flexibility",
                    "Enhanced cardiovascular fitness",
                    "Reduced medication dependence",
                    "Better stress management",
                    "Optimal weight maintenance",
                    "Improved sleep quality",
                    "Overall cardiovascular wellness"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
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
          <div className="bg-red-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-red-600">Reverse Hypertension</span>, 
              <span className="font-semibold text-red-600"> Improve Heart Health</span>, and 
              <span className="font-semibold text-red-600"> Embrace Cardiovascular Wellness</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're newly diagnosed or have been managing high blood pressure for years, 
              our program offers transformative solutions for lasting cardiovascular health.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-red-600 hover:bg-red-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default HypertensionPage;
