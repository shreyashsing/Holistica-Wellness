
import { Shield, CheckCircle, Users, Target, Zap, Heart, TrendingUp, Award, Activity, Thermometer, Battery } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ThyroidPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Thyroid Dysfunction"
        subtitle="Comprehensive reversal protocols focusing on cellular inflammation and gut-thyroid axis"
        overview="Comprehensive reversal protocols for hypo- and hyperthyroidism, focusing on cellular inflammation and the gut-thyroid axis for lasting endocrine health."
        approach={[
          "T3, T4, TSH, Reverse T3 + Antibody Profiling",
          "Thyroid-Repairing Adaptogens",
          "Panchakarma for Endocrine Reset",
          "Gut Repair + Emotional Resilience Coaching"
        ]}
        conditions={[
          "Hypothyroidism, Hashimoto's",
          "Thyroid Fatigue, Brain Fog",
          "Irregular Cycles, Weight Issues"
        ]}
        icon={<Shield className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-teal-400 to-cyan-500"
        backgroundImage="/doctor-making-ultrasound-thyroid-gland-woman-patient-clinic-diagnosis-treatment-autoimmune-thyroiditis-concept.jpg"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-teal-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE THYROID REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally restore thyroid function and hormone balance. 
              Our integrative approach addresses root causes of thyroid dysfunction for optimal endocrine health.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/thyroid1.jpg" 
                alt="Thyroid health" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-teal-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 87.9%</span>
            </div>
            <p className="text-lg font-semibold text-teal-600">[Leading Results in Thyroid Health]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING THYROID HEALTH THROUGH COMPREHENSIVE CARE
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 5 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-teal-600 mb-2">NORMAL</div>
                <div className="text-lg font-semibold text-foreground">TSH LEVELS</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-teal-600 mb-2">80%</div>
                <div className="text-lg font-semibold text-foreground">ENERGY IMPROVEMENT</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-teal-600 mb-2">70%</div>
                <div className="text-lg font-semibold text-foreground">MEDICATION REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-teal-600 mb-2">85%</div>
                <div className="text-lg font-semibold text-foreground">SYMPTOM RELIEF</div>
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
                <CardTitle className="text-2xl text-teal-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Fatigue and low energy",
                    "Weight gain or difficulty losing weight",
                    "Hair loss and brittle nails",
                    "Cold intolerance",
                    "Brain fog and memory issues",
                    "Depression and mood swings",
                    "Irregular menstrual cycles",
                    "Constipation and digestive issues",
                    "Dry skin and slow wound healing"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-teal-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Thyroid dysfunction develops from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Autoimmune conditions (Hashimoto's)",
                    "Nutritional deficiencies (iodine, selenium)",
                    "Chronic stress and adrenal fatigue",
                    "Gut dysbiosis and leaky gut",
                    "Environmental toxins",
                    "Genetic predisposition",
                    "Hormonal imbalances",
                    "Chronic inflammation"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through comprehensive endocrine support.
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
            <Card className="p-8 shadow-soft border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-teal-600" />
                </div>
                <CardTitle className="text-xl text-teal-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Thyroid Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive thyroid diagnostic tool evaluates hormone levels, antibody profiles, 
                  and gut-thyroid axis function to identify root causes for personalized treatment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-teal-600" />
                </div>
                <CardTitle className="text-xl text-teal-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Endocrine Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based endocrinology, Ayurveda, Functional medicine, 
                  Nutrition therapy, and Stress management for comprehensive thyroid restoration.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-teal-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-teal-600" />
                </div>
                <CardTitle className="text-xl text-teal-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on endocrine root causes rather than symptoms, 
                  achieving the highest success rates in thyroid function restoration.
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
                  alt="Thyroid assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-teal-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our thyroid-focused approach begins with comprehensive endocrine awareness using 
                  HEALTH FIRST diagnostic tool. We identify hormone imbalances, autoimmune markers, 
                  and gut-thyroid axis dysfunction contributing to thyroid issues.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Thyroid analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-teal-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our endocrine specialists analyze thyroid hormones, antibody levels, 
                  and nutritional status to understand your unique thyroid dysfunction profile 
                  and develop targeted treatment strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Thyroid treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-teal-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating thyroid therapies, 
                  Ayurvedic adaptogens, gut repair protocols, and stress management 
                  for sustainable thyroid function restoration.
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
              Our treatments are fully customized for thyroid health, addressing dysfunction through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "THYROID HORMONE TESTING",
                description: "Comprehensive testing including T3, T4, TSH, reverse T3, and thyroid antibodies for accurate diagnosis.",
                image: "/hormone.jpg"
              },
              {
                title: "ADAPTOGENIC HERBS",
                description: "Ayurvedic adaptogens and thyroid-supporting herbs to restore natural hormone production.",
                image: "/herbs.webp"
              },
              {
                title: "PANCHAKARMA DETOX",
                description: "Traditional Ayurvedic detoxification to reset endocrine function and eliminate toxins.",
                image: "/panchkarma.jpg"
              },
              {
                title: "GUT REPAIR PROTOCOL",
                description: "Comprehensive gut healing to address the gut-thyroid axis and improve nutrient absorption.",
                image: "/gut.jpg"
              },
              {
                title: "STRESS MANAGEMENT",
                description: "Comprehensive stress reduction techniques to support adrenal-thyroid axis balance.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "NUTRITIONAL THERAPY",
                description: "Targeted nutrition plans to support thyroid function with essential nutrients and minerals.",
                image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-teal-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-teal-600 mb-3">{treatment.title}</h3>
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
                <CardTitle className="text-2xl text-teal-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Family history of thyroid disease",
                    "Autoimmune conditions",
                    "Chronic stress",
                    "Nutritional deficiencies",
                    "Environmental toxin exposure",
                    "Hormonal imbalances",
                    "Gut dysbiosis",
                    "Age (more common in women over 40)"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-teal-600">PARAMETERS OF THYROID RECOVERY</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Normalized TSH levels",
                    "Optimal T3 and T4 balance",
                    "Reduced thyroid antibodies",
                    "Improved energy levels",
                    "Weight normalization",
                    "Enhanced mental clarity",
                    "Regular menstrual cycles",
                    "Overall endocrine wellness"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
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
          <div className="bg-teal-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-teal-600">Restore Thyroid Function</span>, 
              <span className="font-semibold text-teal-600"> Balance Hormones</span>, and 
              <span className="font-semibold text-teal-600"> Achieve Endocrine Wellness</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're dealing with hypothyroidism, hyperthyroidism, or autoimmune thyroid conditions, 
              our program offers transformative solutions for lasting thyroid health.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-teal-600 hover:bg-teal-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default ThyroidPage;
