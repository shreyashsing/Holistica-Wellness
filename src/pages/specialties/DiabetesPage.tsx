import { Activity, CheckCircle, Users, Target, Zap, Heart, TrendingUp, Award } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const DiabetesPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Diabetes Management"
        subtitle="Experience a transformative, reversal-based approach to Type 2 diabetes"
        overview="Our comprehensive diabetes program integrates precision diagnostics, therapeutic nutrition, movement therapy, and root-cause detoxification. We focus on not just managing, but actively reversing metabolic dysfunctions by addressing the underlying causes through personalized care."
        approach={[
          "Functional Insulin Resistance Profiling",
          "Continuous Glucose Monitoring (CGM)",
          "Personalized Anti-Inflammatory Diet",
          "Panchakarma Detox for Metabolic Reset",
          "Stress Reduction (HRV, yoga, guided breathwork)"
        ]}
        conditions={[
          "Type 2 Diabetes",
          "Pre-diabetes",
          "Metabolic Syndrome",
          "Non-alcoholic Fatty Liver Disease (NAFLD)"
        ]}
        icon={<Activity className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-healing to-wellness"
        backgroundImage="/side-view-diabetic-woman-checking-her-glucose-level.jpg"
      />

      {/* Hero Results Section */}
      <section className="py-16 bg-gradient-to-br from-healing/10 to-wellness/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-healing text-white mb-4">Globally Approved</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE DIABETES REVERSAL PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A clinically proven program designed to naturally control blood sugar and HbA1c levels. 
              By integrating multiple systems of medicine, we offer a distinctive approach to diabetes reversal, 
              targeting and healing the root cause.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/diabete.jpg" 
                alt="Diabetes management" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-healing text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 98.1%</span>
            </div>
            <p className="text-lg font-semibold text-healing">[One of the HIGHEST IN THE INDUSTRY]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING LIVES THROUGH DIABETES REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 3 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-healing mb-2">&lt;6.5</div>
                <div className="text-lg font-semibold text-foreground">HBA1c</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-healing mb-2">0</div>
                <div className="text-lg font-semibold text-foreground">OFF MEDICATIONS</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-healing mb-2">15-20%</div>
                <div className="text-lg font-semibold text-foreground">WEIGHT REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-healing mb-2">5-15mlU/L</div>
                <div className="text-lg font-semibold text-foreground">SERUM FASTING INSULIN</div>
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
                <CardTitle className="text-2xl text-healing flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Increased thirst",
                    "Frequent urination", 
                    "Increased hunger",
                    "Unintended weight loss",
                    "Fatigue, blurred vision",
                    "Slow-healing sores",
                    "Frequent infections",
                    "Numbness or tingling in hands/feet",
                    "Areas of darkened skin"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-healing flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Type 2 diabetes arises from insulin resistance in:
                </p>
                <ul className="space-y-3 mb-6">
                  {["Muscle", "Fat", "Liver cells"].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Contributing factors include being overweight and inactive, coupled with insufficient insulin production by the pancreas.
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
            <Card className="p-8 shadow-soft border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-healing/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-healing" />
                </div>
                <CardTitle className="text-xl text-healing">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Diagnostic</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive diagnostic tool conducts thorough health assessment to identify root causes, 
                  enabling the most effective personalized treatment plans.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-healing/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-healing" />
                </div>
                <CardTitle className="text-xl text-healing">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Medical Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Harnesses benefits of Evidence-based medicine, Ayurveda, Yoga, Meditation, Physiotherapy, 
                  Quantum Healing, and AI diagnostics for lasting results.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-healing/20 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-healing/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-healing" />
                </div>
                <CardTitle className="text-xl text-healing">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Years of experience with clinically proven 3A approach, focusing on root causes 
                  rather than symptoms for highest success rates.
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
                  alt="Doctor consultation" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-healing">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our patient-centric approach begins with Awareness using HEALTH FIRST diagnostic tool. 
                  We identify root causes and uncover specific imbalances often missed by traditional methods.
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
                <CardTitle className="text-2xl text-healing">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our team identifies specific biomarkers, imbalances, and lifestyle factors. 
                  By correlating data with medical knowledge, we provide precise health analysis.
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
                <CardTitle className="text-2xl text-healing">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating Modern therapies, Ayurvedic remedies, 
                  Yoga, Meditation, and tech-supported health monitoring for comprehensive management.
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
              Our treatments are fully customized and personalized, taking into account unique findings from each patient's Health First diagnostic report.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "AYURVEDA",
                description: "Restoring balance and vitality through personalized holistic practices grounded in ancient wisdom.",
                image: "/ayur.webp"
              },
              {
                title: "THERAPEUTIC YOGA",
                description: "Nurturing wellness through mindful movement, breathwork, and meditation tailored to individual health concerns.",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "HYDROGEN THERAPY",
                description: "Harnessing molecular hydrogen's antioxidant power to neutralize free radicals and promote cellular health.",
                image: "/woman-getting-skin-treatment-spa.jpg"
              },
              {
                title: "BREATHING EXERCISE",
                description: "Cultivating well-being by harnessing the transformative power of breath to induce relaxation and reduce stress.",
                image: "/breathe.jpg"
              },
              {
                title: "MEDITATION THERAPY",
                description: "Cultivating inner peace, emotional regulation, and spiritual growth through mindful awareness practices.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "PHYSIOTHERAPY",
                description: "Restoring function and promoting well-being through tailored exercises, manual therapy, and modalities.",
                image: "/physio.jpg"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-healing/20 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-healing mb-3">{treatment.title}</h3>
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
                <CardTitle className="text-2xl text-healing">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Overweight",
                    "Inactivity",
                    "Family History",
                    "Stress",
                    "Sleep Disturbance",
                    "Blood Lipid Levels",
                    "Faulty Life style"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-healing">PARAMETERS OF DIABETES REVERSAL</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Improved Insulin Sensitivity",
                    "Normalized Blood Sugar Levels",
                    "Reduced Reliance on Medication",
                    "Weight Management",
                    "Enhanced Energy Levels",
                    "Overall Well-Being - Successful Diabetes Reversal"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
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
          <div className="bg-healing-light p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-healing">Reverse Type 2 diabetes</span>, 
              <span className="font-semibold text-healing"> Improve Vitality</span>, and 
              <span className="font-semibold text-healing"> Embrace a Holistic Approach</span> towards healthy life is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're newly diagnosed or struggling to manage diabetes, our program offers transformative solutions for a healthier tomorrow.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default DiabetesPage;
