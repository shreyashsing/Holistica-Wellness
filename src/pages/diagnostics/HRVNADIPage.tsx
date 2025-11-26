
import { CheckCircle, Clock, FileText, Calendar, Target, TrendingUp, Zap, Heart, Brain, Activity, Users, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const HRVNADIPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-yellow-500 to-orange-600 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Zap className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            HRV-NADI
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            An innovative assessment that integrates Heart Rate Variability with the ancient Ayurvedic practice of Nadi Pariksha (pulse diagnosis) for comprehensive health evaluation.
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
                Bridging Ancient Wisdom and Modern Science
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                HRV-NADI combines the precision of modern Heart Rate Variability technology with the traditional wisdom of Ayurvedic pulse diagnosis. This unique integration offers a comprehensive understanding of your physical and psychological health through both quantitative and qualitative assessments.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Modern HRV technology integration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Traditional Nadi Pariksha assessment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Dosha balance evaluation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Holistic health insights</span>
                </div>
              </div>
            </div>
            <Card className="p-8 shadow-soft border-healing/20">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-healing flex items-center">
                  <FileText className="h-6 w-6 mr-2" />
                  Assessment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    Duration:
                  </span>
                  <span className="font-medium">20-30 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <FileText className="h-4 w-4 mr-2" />
                    Type:
                  </span>
                  <span className="font-medium">Integrated HRV & Pulse Analysis</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Format:
                  </span>
                  <span className="font-medium">One-on-one consultation</span>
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
              Comprehensive HRV-NADI Evaluation
            </h2>
            <p className="text-xl text-muted-foreground">
              Integrating modern technology with ancient Ayurvedic wisdom for complete health assessment
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="h-8 w-8" />,
                title: "HRV Quantification",
                description: "Precise measurement of heart rate variability patterns and autonomic nervous system function",
                gradient: "from-red-500 to-rose-600"
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Nadi Pariksha",
                description: "Traditional pulse diagnosis using specific finger placements to assess constitutional balance",
                gradient: "from-amber-500 to-orange-600"
              },
              {
                icon: <Brain className="h-8 w-8" />,
                title: "Dosha Assessment",
                description: "Evaluation of Vata, Pitta, and Kapha predominance and their impact on health",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: <Activity className="h-8 w-8" />,
                title: "Energy Pattern Analysis",
                description: "Assessment of energy flow patterns and their correlation with physical health",
                gradient: "from-green-500 to-emerald-600"
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Stress Pattern Evaluation",
                description: "Combined analysis of modern stress markers and traditional pulse quality indicators",
                gradient: "from-blue-500 to-cyan-600"
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Integrated Health Insights",
                description: "Comprehensive understanding through the synthesis of both assessment methodologies",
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
              Benefits of HRV-NADI Assessment
            </h2>
            <p className="text-xl text-muted-foreground">
              Unique insights from the integration of modern science and ancient wisdom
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
                  <h4 className="font-semibold text-foreground mb-2">Comprehensive Health Picture</h4>
                  <p className="text-muted-foreground">
                    Get both quantitative HRV data and qualitative constitutional insights for complete understanding.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Dosha Imbalance Identification</h4>
                  <p className="text-muted-foreground">
                    Understand your constitutional imbalances and their impact on your current health status.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Personalized Treatment Approach</h4>
                  <p className="text-muted-foreground">
                    Receive recommendations that integrate both modern and traditional healing approaches.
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
                  <h4 className="font-semibold text-foreground mb-2">Enhanced Self-Awareness</h4>
                  <p className="text-muted-foreground">
                    Develop deeper understanding of your body's patterns and constitutional tendencies.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Preventive Health Management</h4>
                  <p className="text-muted-foreground">
                    Identify and address imbalances before they manifest as physical symptoms.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Integrated Wellness Approach</h4>
                  <p className="text-muted-foreground">
                    Benefit from the best of both modern technology and traditional healing wisdom.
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
            Ready to Experience Integrated Health Assessment?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Discover the power of combining modern HRV technology with ancient Ayurvedic pulse diagnosis.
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

export default HRVNADIPage;
