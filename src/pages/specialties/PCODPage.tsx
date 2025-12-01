
import { Flower, CheckCircle, Users, Target, Zap, Heart, TrendingUp, Award, Calendar, Activity, Brain, Leaf } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PCODPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="PCOD / PCOS"
        subtitle="Deep endocrine support through gut-hormone balance and ovulation restoration"
        overview="Our endocrine support program for PCOD/PCOS focuses on gut-hormone balance, ovulation restoration, and metabolic rebalance, empowering women to reclaim hormonal health naturally."
        approach={[
          "Dutch Test / Hormonal Diagnostics",
          "Ayurvedic Hormone Modulators (Shatavari, Lodhra)",
          "Ovarian Detox, Insulin Sensitization Herbs",
          "Fertility Coaching & Menstrual Alignment Therapy"
        ]}
        conditions={[
          "PCOD / PCOS",
          "Irregular Menstruation",
          "Hormonal Acne",
          "Anovulation-Related Infertility"
        ]}
        icon={<Flower className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-pink-400 to-rose-500"
        backgroundImage="/asian-doctor-visit-examines-young-adult-woman-hospital-with-stomach-ache-doctor-checking-up-consulting-health-care-wearing-mask-protect-covid19-pandemic.jpg"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-pink-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE PCOD/PCOS REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally restore hormonal balance and ovulation. 
              Our integrative approach targets root causes, offering women a path to reclaim their reproductive health.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/pcod.webp" 
                alt="PCOD treatment" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-pink-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 96.3%</span>
            </div>
            <p className="text-lg font-semibold text-pink-600">[Leading Results in Women's Health]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING WOMEN'S HEALTH THROUGH PCOD/PCOS REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 6 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-pink-600 mb-2">85%</div>
                <div className="text-lg font-semibold text-foreground">REGULAR CYCLES</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-pink-600 mb-2">78%</div>
                <div className="text-lg font-semibold text-foreground">OVULATION RESTORED</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-pink-600 mb-2">70%</div>
                <div className="text-lg font-semibold text-foreground">WEIGHT NORMALIZED</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-pink-600 mb-2">92%</div>
                <div className="text-lg font-semibold text-foreground">HORMONAL BALANCE</div>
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
                <CardTitle className="text-2xl text-pink-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Irregular or absent periods",
                    "Excessive hair growth (hirsutism)",
                    "Acne and oily skin",
                    "Weight gain or difficulty losing weight",
                    "Hair thinning or male-pattern baldness",
                    "Darkening of skin (acanthosis nigricans)",
                    "Mood changes and depression",
                    "Fatigue and low energy",
                    "Difficulty getting pregnant"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-pink-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-pink-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  PCOD/PCOS arises from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Insulin resistance",
                    "Hormonal imbalances",
                    "Genetic predisposition",
                    "Chronic inflammation",
                    "Stress and lifestyle factors",
                    "Environmental toxins"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-pink-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through integrated healing approaches.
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
            <Card className="p-8 shadow-soft border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-pink-600" />
                </div>
                <CardTitle className="text-xl text-pink-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Hormonal Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive diagnostic tool evaluates hormonal patterns, metabolic markers, 
                  and lifestyle factors to identify root causes of PCOD/PCOS for personalized treatment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-pink-600" />
                </div>
                <CardTitle className="text-xl text-pink-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Women's Health Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based medicine, Ayurveda, Yoga, Nutrition therapy, 
                  and Mind-body practices for comprehensive hormonal healing and restoration.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-pink-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-pink-600" />
                </div>
                <CardTitle className="text-xl text-pink-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on hormonal root causes rather than symptoms, 
                  achieving the highest success rates in women's reproductive health.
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
                  alt="Hormonal assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-pink-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our women-centric approach begins with comprehensive hormonal awareness using 
                  HEALTH FIRST diagnostic tool. We identify hormonal imbalances, metabolic dysfunctions, 
                  and lifestyle factors contributing to PCOD/PCOS.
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
                <CardTitle className="text-2xl text-pink-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our specialists analyze hormonal patterns, insulin resistance markers, 
                  and reproductive health indicators to understand your unique PCOD/PCOS presentation 
                  and develop targeted treatment strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Personalized treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-pink-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating hormonal therapies, 
                  Ayurvedic treatments, nutritional interventions, and lifestyle modifications 
                  for sustainable PCOD/PCOS reversal.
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
              Our treatments are fully customized for women's hormonal health, addressing PCOD/PCOS through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "HORMONAL BALANCING",
                description: "Restoring natural hormone production through Ayurvedic herbs and bio-identical hormone support.",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "OVULATION RESTORATION",
                description: "Targeted therapies to restore natural ovulation cycles and improve fertility naturally.",
                image: "/ovulation.jpg"
              },
              {
                title: "INSULIN SENSITIZATION",
                description: "Addressing insulin resistance through targeted nutrition and herbal interventions.",
                image: "/insulin.jpg"
              },
              {
                title: "THERAPEUTIC YOGA",
                description: "Specialized yoga sequences for hormonal balance and stress reduction in PCOD/PCOS.",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "NUTRITIONAL THERAPY",
                description: "Personalized nutrition plans to address metabolic dysfunction and support hormonal health.",
                image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "STRESS MANAGEMENT",
                description: "Comprehensive stress reduction techniques including meditation and breathwork for hormonal balance.",
                image: "/carefree-sportswoman-with-arms-outstretched-standing-cliff-foggy-weather-copy-space.jpg"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-pink-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-pink-600 mb-3">{treatment.title}</h3>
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
                <CardTitle className="text-2xl text-pink-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Genetic predisposition",
                    "Insulin resistance",
                    "Chronic inflammation",
                    "Sedentary lifestyle",
                    "Poor diet quality",
                    "Chronic stress",
                    "Environmental toxins",
                    "Sleep disorders"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-pink-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-pink-600">PARAMETERS OF PCOD/PCOS REVERSAL</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Regular menstrual cycles",
                    "Restored ovulation",
                    "Improved insulin sensitivity",
                    "Hormonal balance achievement",
                    "Weight normalization",
                    "Reduced inflammation markers",
                    "Enhanced fertility",
                    "Overall reproductive wellness"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-pink-600 mt-0.5 flex-shrink-0" />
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
          <div className="bg-pink-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Any woman seeking to <span className="font-semibold text-pink-600">Reverse PCOD/PCOS</span>, 
              <span className="font-semibold text-pink-600"> Restore Fertility</span>, and 
              <span className="font-semibold text-pink-600"> Achieve Hormonal Balance</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're newly diagnosed or have been struggling with PCOD/PCOS for years, 
              our program offers transformative solutions for lasting reproductive health.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-pink-600 hover:bg-pink-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default PCODPage;
