
import { CheckCircle, Clock, FileText, Calendar, Target, TrendingUp, Heart, Activity, Brain, Shield, Zap, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const HRVPage = () => {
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
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/80 to-rose-600/80"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Heart className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            HRV (Heart Rate Variability)
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            Measures the subtle variations in the time intervals between your heartbeats, providing a valuable indicator of how well your body balances stress and relaxation.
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
                Understanding Heart Rate Variability
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                HRV reflects the adaptability of your autonomic nervous system. A higher HRV generally suggests better heart health and greater resilience to stress, indicating your body's ability to respond effectively to various challenges and recover efficiently.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Autonomic nervous system function assessment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Stress resilience quantification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Recovery capacity analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Heart health adaptability measurement</span>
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
                  <span className="font-medium">Non-invasive monitoring</span>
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
              Comprehensive HRV Analysis
            </h2>
            <p className="text-xl text-muted-foreground">
              Advanced metrics that reveal your autonomic nervous system function
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="h-8 w-8" />,
                title: "Beat-to-Beat Analysis",
                description: "Precise measurement of time intervals between heartbeats for accurate HRV assessment",
                gradient: "from-red-500 to-rose-600"
              },
              {
                icon: <Brain className="h-8 w-8" />,
                title: "Autonomic Balance",
                description: "Evaluation of sympathetic and parasympathetic nervous system activity",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Stress Resilience",
                description: "Assessment of your body's ability to adapt to and recover from stress",
                gradient: "from-green-500 to-emerald-600"
              },
              {
                icon: <Activity className="h-8 w-8" />,
                title: "Recovery Monitoring",
                description: "Tracking of your body's recovery capacity and restoration processes",
                gradient: "from-blue-500 to-cyan-600"
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Performance Metrics",
                description: "Analysis of HRV patterns related to physical and mental performance",
                gradient: "from-amber-500 to-orange-600"
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Lifestyle Correlation",
                description: "Understanding how daily habits and lifestyle choices affect your HRV",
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
              Benefits of HRV Testing
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive insights for optimizing your health and performance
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
                  <h4 className="font-semibold text-foreground mb-2">Stress Level Assessment</h4>
                  <p className="text-muted-foreground">
                    Get immediate insights into your current stress levels and autonomic nervous system balance.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Recovery Status</h4>
                  <p className="text-muted-foreground">
                    Understand whether your body is ready for training or needs more recovery time.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Personalized Recommendations</h4>
                  <p className="text-muted-foreground">
                    Receive targeted advice for improving your HRV and overall autonomic function.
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
                  <h4 className="font-semibold text-foreground mb-2">Enhanced Stress Management</h4>
                  <p className="text-muted-foreground">
                    Develop better stress resilience and improve your body's ability to handle challenges.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Optimized Performance</h4>
                  <p className="text-muted-foreground">
                    Improve athletic and cognitive performance through better autonomic balance.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Improved Heart Health</h4>
                  <p className="text-muted-foreground">
                    Support cardiovascular health through enhanced autonomic nervous system function.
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
            Ready to Optimize Your Heart Rate Variability?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Discover your body's stress resilience and recovery capacity with our comprehensive HRV analysis.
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

export default HRVPage;
