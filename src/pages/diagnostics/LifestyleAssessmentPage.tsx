
import { CheckCircle, Clock, FileText, Calendar, Target, TrendingUp, Heart, Activity, Brain, Users, Home, Leaf } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const LifestyleAssessmentPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-healing to-wellness py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Lifestyle Assessment
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            A comprehensive evaluation of your daily habits, including diet, exercise routines, sleep patterns, stress levels, social support networks, and environmental exposures.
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
                Understanding Your Lifestyle Impact
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Your daily habits and lifestyle choices have a profound impact on your overall health and well-being. Our comprehensive Lifestyle Assessment provides crucial insights into how your current lifestyle influences your physical, mental, and emotional health.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Identifies health-promoting and risk factors</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Reveals patterns affecting energy and vitality</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Provides foundation for personalized interventions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Tracks progress over time</span>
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
                  <span className="font-medium">45-60 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <FileText className="h-4 w-4 mr-2" />
                    Type:
                  </span>
                  <span className="font-medium">Comprehensive Questionnaire</span>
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

      {/* Comprehensive Evaluation Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Lifestyle Evaluation
            </h2>
            <p className="text-xl text-muted-foreground">
              We assess every aspect of your lifestyle that impacts your health and well-being
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Leaf className="h-8 w-8" />,
                title: "Dietary Habits",
                description: "Nutrition quality, eating patterns, food sensitivities, hydration, and supplement use",
                gradient: "from-green-500 to-emerald-600"
              },
              {
                icon: <Activity className="h-8 w-8" />,
                title: "Exercise & Movement",
                description: "Physical activity levels, exercise types, sedentary time, and movement quality",
                gradient: "from-blue-500 to-cyan-600"
              },
              {
                icon: <Brain className="h-8 w-8" />,
                title: "Sleep Patterns",
                description: "Sleep quality, duration, timing, sleep hygiene, and recovery patterns",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: <Heart className="h-8 w-8" />,
                title: "Stress Management",
                description: "Stress levels, coping mechanisms, relaxation practices, and stress triggers",
                gradient: "from-pink-500 to-rose-600"
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Social Support",
                description: "Relationships, social connections, family dynamics, and community involvement",
                gradient: "from-amber-500 to-orange-600"
              },
              {
                icon: <Home className="h-8 w-8" />,
                title: "Environmental Factors",
                description: "Living environment, work conditions, toxin exposure, and nature connection",
                gradient: "from-teal-500 to-green-600"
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
              Benefits of Lifestyle Assessment
            </h2>
            <p className="text-xl text-muted-foreground">
              Gain valuable insights that lead to transformative health improvements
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
                  <h4 className="font-semibold text-foreground mb-2">Health Risk Identification</h4>
                  <p className="text-muted-foreground">
                    Identify lifestyle factors that may be contributing to current health issues or increasing future disease risk.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Personalized Recommendations</h4>
                  <p className="text-muted-foreground">
                    Receive specific, actionable recommendations tailored to your unique lifestyle and health goals.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Goal Setting Foundation</h4>
                  <p className="text-muted-foreground">
                    Establish realistic, achievable health goals based on your current lifestyle patterns.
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
                  <h4 className="font-semibold text-foreground mb-2">Disease Prevention</h4>
                  <p className="text-muted-foreground">
                    Reduce risk of chronic diseases through targeted lifestyle modifications.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Enhanced Energy & Vitality</h4>
                  <p className="text-muted-foreground">
                    Optimize daily habits to improve energy levels, mood, and overall quality of life.
                  </p>
                </div>
                <div className="bg-healing-light p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2">Sustainable Health Practices</h4>
                  <p className="text-muted-foreground">
                    Develop long-lasting healthy habits that support lifelong wellness.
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
            Ready to Transform Your Lifestyle?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Take the first step towards optimal health with our comprehensive Lifestyle Assessment.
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

export default LifestyleAssessmentPage;
