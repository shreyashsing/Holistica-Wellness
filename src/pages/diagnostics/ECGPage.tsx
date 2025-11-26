
import { CheckCircle, Clock, FileText, Calendar, Target, TrendingUp, Heart, Activity, Shield, Zap, AlertTriangle, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ECGPage = () => {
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
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/80 to-pink-600/80"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Heart className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            ECG (Electrocardiogram)
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            A quick and non-invasive test that records the electrical signals of your heart to diagnose irregular heartbeats and assess cardiac health.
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
                Understanding Your Heart's Electrical Activity
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                An ECG captures the electrical impulses that control your heartbeat, providing crucial information about your heart's rhythm, rate, and overall cardiac health. This simple yet powerful diagnostic tool can detect various heart conditions and guide appropriate treatment decisions.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Arrhythmia detection and classification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Heart attack identification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Electrical conduction pathway evaluation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Cardiac risk assessment</span>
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
                  <span className="font-medium">5-10 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <FileText className="h-4 w-4 mr-2" />
                    Type:
                  </span>
                  <span className="font-medium">12-lead ECG Recording</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Results:
                  </span>
                  <span className="font-medium">Immediate</span>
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
              Comprehensive ECG Analysis
            </h2>
            <p className="text-xl text-muted-foreground">
              Detailed assessment of your heart's electrical activity and cardiac function
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="h-8 w-8" />,
                title: "Rhythm Analysis",
                description: "Assessment of heart rhythm regularity and identification of any arrhythmic patterns",
                gradient: "from-red-500 to-rose-600"
              },
              {
                icon: <Activity className="h-8 w-8" />,
                title: "Rate Evaluation",
                description: "Measurement of heart rate and evaluation of whether it falls within normal ranges",
                gradient: "from-blue-500 to-cyan-600"
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Conduction Assessment",
                description: "Analysis of electrical conduction pathways through the heart chambers",
                gradient: "from-amber-500 to-orange-600"
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Ischemia Detection",
                description: "Identification of signs indicating reduced blood flow to heart muscle",
                gradient: "from-green-500 to-emerald-600"
              },
              {
                icon: <AlertTriangle className="h-8 w-8" />,
                title: "Abnormality Identification",
                description: "Detection of various cardiac abnormalities and structural heart issues",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Risk Stratification",
                description: "Assessment of cardiovascular risk factors based on ECG findings",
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
              Benefits of ECG Testing
            </h2>
            <p className="text-xl text-muted-foreground">
              Essential cardiac screening for comprehensive heart health assessment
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
                  <h4 className="font-semibold text-foreground mb-2">Rapid Diagnosis</h4>
                  <p className="text-muted-foreground">
                    Get immediate results and quick identification of potential cardiac issues requiring attention.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Risk Assessment</h4>
                  <p className="text-muted-foreground">
                    Evaluate your current cardiovascular risk and identify areas for preventive intervention.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Treatment Guidance</h4>
                  <p className="text-muted-foreground">
                    Provide essential information to guide appropriate cardiac treatment and management strategies.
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
                  <h4 className="font-semibold text-foreground mb-2">Preventive Care</h4>
                  <p className="text-muted-foreground">
                    Enable early detection and prevention of serious cardiac events through regular monitoring.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Treatment Monitoring</h4>
                  <p className="text-muted-foreground">
                    Track the effectiveness of cardiac treatments and medications over time.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Improved Heart Health</h4>
                  <p className="text-muted-foreground">
                    Support long-term cardiovascular health through early intervention and lifestyle modifications.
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
            Ready to Assess Your Heart Health?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get a comprehensive evaluation of your cardiac function with our professional ECG assessment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://calendly.com/drdharmeshshah/consultation" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book Your Assessment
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

export default ECGPage;
