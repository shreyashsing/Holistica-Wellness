
import { Scale, CheckCircle, Users, Target, Zap, Heart, TrendingUp, Award, Activity, Dumbbell, Apple } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ObesityPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Obesity & Weight Management"
        subtitle="Root-cause centered obesity care addressing metabolism and emotional patterns"
        overview="Address the root causes of obesity with a comprehensive program targeting metabolism, inflammation, emotional patterns, and microbiome health."
        approach={[
          "Metabolic & Detox Profiling (Thyroid, Insulin, Gut)",
          "Ayurvedic Udwarthana + Panchakarma",
          "Structured Intermittent Fasting Protocols",
          "Emotional Eating Support, Energy Balancing"
        ]}
        conditions={[
          "Lifestyle-Induced Obesity",
          "Hormonal Weight Gain",
          "Emotional Eating Disorders"
        ]}
        icon={<Scale className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-green-400 to-emerald-500"
        backgroundImage="/obesity-cause-diabetes-high-blood-600nw-2020324028.webp"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-green-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE OBESITY REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally address obesity through metabolic restoration. 
              Our integrative approach targets root causes for sustainable weight management and optimal health.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80" 
                alt="Weight management" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-green-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 91.8%</span>
            </div>
            <p className="text-lg font-semibold text-green-600">[Leading Results in Weight Management]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING LIVES THROUGH OBESITY REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 6 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-green-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-green-600 mb-2">25-40%</div>
                <div className="text-lg font-semibold text-foreground">WEIGHT REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-green-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-green-600 mb-2">85%</div>
                <div className="text-lg font-semibold text-foreground">METABOLIC IMPROVEMENT</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-green-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-green-600 mb-2">90%</div>
                <div className="text-lg font-semibold text-foreground">ENERGY INCREASE</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-green-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-green-600 mb-2">75%</div>
                <div className="text-lg font-semibold text-foreground">EMOTIONAL BALANCE</div>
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
                <CardTitle className="text-2xl text-green-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Excessive weight gain",
                    "Difficulty losing weight",
                    "Fatigue and low energy",
                    "Joint pain and mobility issues",
                    "Sleep disturbances",
                    "Emotional eating patterns",
                    "Reduced self-esteem",
                    "Increased risk of chronic diseases",
                    "Shortness of breath during activities"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-green-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Obesity develops from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Metabolic dysfunction",
                    "Hormonal imbalances",
                    "Emotional eating patterns",
                    "Sedentary lifestyle",
                    "Poor dietary choices",
                    "Genetic predisposition",
                    "Chronic inflammation",
                    "Gut microbiome imbalance"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through comprehensive metabolic restoration.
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
            <Card className="p-8 shadow-soft border-green-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl text-green-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Metabolic Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive metabolic diagnostic tool evaluates hormonal patterns, digestive health, 
                  and emotional factors to identify root causes of obesity for personalized treatment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-green-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl text-green-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Weight Management Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based medicine, Ayurveda, Nutrition therapy, Exercise science, 
                  and Emotional wellness for comprehensive obesity reversal and sustainable weight management.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-green-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl text-green-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on metabolic root causes rather than symptoms, 
                  achieving the highest success rates in sustainable weight loss and health optimization.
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
                  alt="Metabolic assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-green-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our weight-focused approach begins with comprehensive metabolic awareness using 
                  HEALTH FIRST diagnostic tool. We identify metabolic patterns, hormonal imbalances, 
                  and lifestyle factors contributing to obesity.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Health analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-green-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our specialists analyze metabolic markers, hormonal profiles, 
                  and emotional patterns to understand your unique obesity profile 
                  and develop targeted treatment strategies for sustainable results.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Weight management" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-green-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating metabolic therapies, 
                  Ayurvedic detox treatments, nutritional interventions, and emotional support 
                  for sustainable obesity reversal and optimal health.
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
              Our treatments are fully customized for metabolic health, addressing obesity through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "METABOLIC DETOX",
                description: "Comprehensive detoxification protocols to restore metabolic function and eliminate toxins affecting weight.",
                image: "/detox.webp"
              },
              {
                title: "AYURVEDIC UDWARTHANA",
                description: "Traditional Ayurvedic massage therapy to stimulate metabolism and reduce adipose tissue naturally.",
                image: "/massage.jpg"
              },
              {
                title: "INTERMITTENT FASTING",
                description: "Structured fasting protocols to reset metabolism and promote healthy weight loss patterns.",
                image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "EMOTIONAL EATING THERAPY",
                description: "Specialized counseling to address emotional triggers and develop healthy eating behaviors.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "MOVEMENT THERAPY",
                description: "Personalized exercise programs designed to boost metabolism and improve physical fitness.",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "NUTRITIONAL THERAPY",
                description: "Personalized nutrition plans to support metabolic health and sustainable weight management.",
                image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-green-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-green-600 mb-3">{treatment.title}</h3>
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
                <CardTitle className="text-2xl text-green-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Genetic predisposition",
                    "Sedentary lifestyle",
                    "Poor dietary habits",
                    "Hormonal imbalances",
                    "Emotional eating patterns",
                    "Chronic stress",
                    "Metabolic disorders",
                    "Lack of sleep"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-green-600">PARAMETERS OF OBESITY REVERSAL</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Sustainable weight loss (25-40%)",
                    "Improved metabolic markers",
                    "Enhanced energy levels",
                    "Better body composition",
                    "Normalized eating patterns",
                    "Improved self-esteem",
                    "Reduced disease risk",
                    "Overall health optimization"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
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
          <div className="bg-green-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-green-600">Reverse Obesity</span>, 
              <span className="font-semibold text-green-600"> Restore Metabolic Health</span>, and 
              <span className="font-semibold text-green-600"> Achieve Sustainable Weight Loss</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're struggling with weight management or seeking to optimize your metabolic health, 
              our program offers transformative solutions for lasting wellness.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-green-600 hover:bg-green-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default ObesityPage;
