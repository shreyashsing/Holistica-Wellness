
import { Wind, CheckCircle, Users, Target, Zap, Heart, TrendingUp, Award, Activity, Stethoscope, Shield } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const AsthmaPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Asthma & Respiratory Wellness"
        subtitle="Strengthen breath resilience and lung vitality using ancient and modern methods"
        overview="Strengthen breath resilience, modulate immunity, and revitalize lung function with a blend of ancient yogic practices and modern pulmonary tools."
        approach={[
          "PFT + HRV-Based Breath Profile",
          "Ayurvedic Herbs (Vasaka, Tulsi, Yashtimadhu)",
          "Buteyko Breathing & Pranayama",
          "Allergy Elimination Protocols"
        ]}
        conditions={[
          "Allergic & Chronic Asthma",
          "Breathlessness, Sinusitis",
          "Exercise-Induced Bronchospasm"
        ]}
        icon={<Wind className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-cyan-400 to-blue-500"
        backgroundImage="/senior-woman-with-medical-problems.jpg"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-cyan-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE ASTHMA REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally restore respiratory health and lung function. 
              Our integrative approach targets root causes of asthma for sustainable breathing wellness.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/asthama.jpg" 
                alt="Respiratory health" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-cyan-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 93.4%</span>
            </div>
            <p className="text-lg font-semibold text-cyan-600">[Leading Results in Respiratory Health]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING RESPIRATORY HEALTH THROUGH ASTHMA REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 4 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-cyan-600 mb-2">85%</div>
                <div className="text-lg font-semibold text-foreground">ATTACK REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-cyan-600 mb-2">70%</div>
                <div className="text-lg font-semibold text-foreground">MEDICATION REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-cyan-600 mb-2">90%</div>
                <div className="text-lg font-semibold text-foreground">LUNG FUNCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-cyan-600 mb-2">80%</div>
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
                <CardTitle className="text-2xl text-cyan-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Shortness of breath",
                    "Chest tightness or pain",
                    "Wheezing when exhaling",
                    "Trouble sleeping due to breathing",
                    "Coughing or wheezing attacks",
                    "Rapid breathing",
                    "Frequent respiratory infections",
                    "Fatigue during physical activity",
                    "Anxiety during breathing difficulties"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-cyan-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Asthma develops from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Genetic predisposition",
                    "Environmental allergens",
                    "Air pollution and irritants",
                    "Respiratory infections",
                    "Stress and emotional factors",
                    "Poor immune system function"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through comprehensive respiratory care.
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
            <Card className="p-8 shadow-soft border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-cyan-600" />
                </div>
                <CardTitle className="text-xl text-cyan-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Respiratory Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive respiratory diagnostic tool evaluates lung function, trigger patterns, 
                  and immune responses to develop personalized treatment plans for lasting asthma relief.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-cyan-600" />
                </div>
                <CardTitle className="text-xl text-cyan-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Respiratory Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based pulmonology, Ayurveda, Pranayama, Breathing therapy, 
                  and Immune modulation for comprehensive respiratory healing and lung strengthening.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-cyan-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-cyan-600" />
                </div>
                <CardTitle className="text-xl text-cyan-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on respiratory root causes rather than symptoms, 
                  achieving the highest success rates in asthma management and reversal.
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
                  alt="Respiratory assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-cyan-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our respiratory-focused approach begins with comprehensive lung health awareness using 
                  HEALTH FIRST diagnostic tool. We identify breathing patterns, trigger factors, 
                  and immune responses contributing to asthma.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Lung analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-cyan-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our respiratory specialists analyze pulmonary function, inflammatory markers, 
                  and environmental triggers to understand your unique asthma profile 
                  and develop targeted treatment strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Respiratory treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-cyan-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating respiratory therapies, 
                  Ayurvedic lung treatments, breathing exercises, and lifestyle modifications 
                  for sustainable asthma reversal and lung strengthening.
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
              Our treatments are fully customized for respiratory health, addressing asthma through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "PRANAYAMA THERAPY",
                description: "Ancient breathing techniques to strengthen lung capacity and regulate respiratory patterns naturally.",
                image: "/pranayam.webp"
              },
              {
                title: "AYURVEDIC LUNG SUPPORT",
                description: "Traditional herbs like Vasaka, Tulsi, and Yashtimadhu to support respiratory health and immunity.",
                image: "/lung.jpg"
              },
              {
                title: "BUTEYKO BREATHING",
                description: "Specialized breathing method to reduce hyperventilation and improve oxygen utilization.",
                image: "/buteyko-legzestechnika.jpg"
              },
              {
                title: "ALLERGY ELIMINATION",
                description: "Comprehensive protocols to identify and eliminate environmental and dietary triggers.",
                image: "/allergy.jpg"
              },
              {
                title: "IMMUNE MODULATION",
                description: "Natural approaches to balance immune responses and reduce inflammatory reactions.",
                image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "STRESS MANAGEMENT",
                description: "Comprehensive stress reduction techniques to address emotional triggers of asthma attacks.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-cyan-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-cyan-600 mb-3">{treatment.title}</h3>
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
                <CardTitle className="text-2xl text-cyan-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Family history of asthma",
                    "Environmental allergens",
                    "Air pollution exposure",
                    "Viral respiratory infections",
                    "Occupational irritants",
                    "Stress and emotional factors",
                    "Poor indoor air quality",
                    "Smoking or secondhand smoke"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-cyan-600">PARAMETERS OF ASTHMA REVERSAL</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Improved lung function (FEV1/FVC)",
                    "Reduced frequency of attacks",
                    "Decreased medication dependence",
                    "Enhanced exercise tolerance",
                    "Better sleep quality",
                    "Improved quality of life",
                    "Strengthened immune system",
                    "Overall respiratory wellness"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-cyan-600 mt-0.5 flex-shrink-0" />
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
          <div className="bg-cyan-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-cyan-600">Reverse Asthma</span>, 
              <span className="font-semibold text-cyan-600"> Strengthen Lung Function</span>, and 
              <span className="font-semibold text-cyan-600"> Achieve Respiratory Wellness</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're newly diagnosed or have been managing asthma for years, 
              our program offers transformative solutions for lasting respiratory health.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-cyan-600 hover:bg-cyan-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default AsthmaPage;
