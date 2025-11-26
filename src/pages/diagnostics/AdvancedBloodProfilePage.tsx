
import { CheckCircle, Clock, FileText, Calendar, Target, TrendingUp, Activity, Microscope, Shield, Zap, Heart, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AdvancedBloodProfilePage = () => {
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
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/80 to-rose-600/80"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Activity className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Blood Test (Advanced Profile)
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            Going beyond standard screenings, this advanced blood panel identifies early warning signs and root causes of cardiometabolic diseases, such as inflammation and insulin resistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book Assessment
              </Button>
            </a>
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Download Sample Report
            </Button>
          </div>
        </div>
      </section>

      {/* Understanding Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Advanced Biomarker Analysis
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our advanced blood profile goes far beyond routine screenings to uncover the root causes of health imbalances. We assess essential nutrients, minerals, vitamins, hormones, and potential environmental factors like heavy metals or infections that may impact your health.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Early disease detection and prevention</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Comprehensive nutritional status assessment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Hormone and metabolic function evaluation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Environmental toxin screening</span>
                </div>
              </div>
            </div>
            <Card className="p-8 shadow-soft border-healing/20">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-healing flex items-center">
                  <FileText className="h-6 w-6 mr-2" />
                  Test Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    Duration:
                  </span>
                  <span className="font-medium">15 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <FileText className="h-4 w-4 mr-2" />
                    Type:
                  </span>
                  <span className="font-medium">Blood Draw</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Results:
                  </span>
                  <span className="font-medium">3-5 business days</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comprehensive Analysis Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Blood Analysis
            </h2>
            <p className="text-xl text-muted-foreground">
              Advanced biomarkers that reveal your complete health picture
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="h-8 w-8" />,
                title: "Cardiometabolic Markers",
                description: "Advanced lipid panel, insulin resistance markers, and cardiovascular risk factors",
                gradient: "from-red-500 to-rose-600"
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Inflammatory Assessment",
                description: "C-reactive protein, inflammatory cytokines, and immune system markers",
                gradient: "from-orange-500 to-red-600"
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Nutritional Profile",
                description: "Essential vitamins, minerals, antioxidants, and micronutrient status",
                gradient: "from-green-500 to-emerald-600"
              },
              {
                icon: <Activity className="h-8 w-8" />,
                title: "Hormone Analysis",
                description: "Thyroid function, reproductive hormones, and adrenal markers",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: <AlertTriangle className="h-8 w-8" />,
                title: "Heavy Metal Screening",
                description: "Toxic metal exposure assessment and detoxification markers",
                gradient: "from-amber-500 to-orange-600"
              },
              {
                icon: <Microscope className="h-8 w-8" />,
                title: "Infection Markers",
                description: "Chronic infection detection and immune response evaluation",
                gradient: "from-teal-500 to-cyan-600"
              }
            ].map((area, index) => (
              <Card key={index} className="border-healing/20 hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-br ${area.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform text-white`}>
                    {area.icon}
                  </div>
                  <CardTitle className="text-lg text-center text-healing">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">{area.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Benefits of Advanced Blood Analysis
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive insights for proactive health management
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-healing mb-6 flex items-center">
                <Target className="h-6 w-6 mr-2" />
                Immediate Benefits
              </h3>
              <div className="space-y-6">
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Early Disease Detection</h4>
                  <p className="text-muted-foreground">
                    Identify potential health issues before symptoms appear, enabling preventive interventions.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Nutritional Deficiency Identification</h4>
                  <p className="text-muted-foreground">
                    Discover specific vitamin, mineral, and nutrient deficiencies affecting your health.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Personalized Treatment Plans</h4>
                  <p className="text-muted-foreground">
                    Receive targeted recommendations based on your unique biomarker profile.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-healing mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Long-term Impact
              </h3>
              <div className="space-y-6">
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Cardiovascular Risk Reduction</h4>
                  <p className="text-muted-foreground">
                    Lower your risk of heart disease through early detection and targeted interventions.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Metabolic Optimization</h4>
                  <p className="text-muted-foreground">
                    Improve insulin sensitivity and metabolic function for better energy and weight management.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Enhanced Longevity</h4>
                  <p className="text-muted-foreground">
                    Support healthy aging through comprehensive biomarker optimization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Uncover Your Health Profile?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get comprehensive insights with our advanced blood analysis and take control of your health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book Your Test
              </Button>
            </a>
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Speak with a Specialist
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdvancedBloodProfilePage;
