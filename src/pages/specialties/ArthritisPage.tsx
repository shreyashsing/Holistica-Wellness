
import { Shield, CheckCircle, TrendingUp, Users, Heart, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ArthritisPage = () => {
  const treatmentApproach = [
    "Anti-inflammatory nutrition therapy",
    "Ayurvedic herbal formulations",
    "Targeted physical therapy and exercise",
    "Stress management and pain coping strategies",
    "Supplement protocols for joint health",
    "Lifestyle modifications for inflammation reduction"
  ];

  const conditions = [
    "Osteoarthritis (wear-and-tear arthritis)",
    "Rheumatoid Arthritis (autoimmune arthritis)",
    "Joint pain and stiffness",
    "Inflammatory arthritis conditions",
    "Chronic joint inflammation",
    "Mobility and function limitations"
  ];

  const successMetrics = [
    { metric: "Pain Reduction", value: "75%", description: "Average reduction in joint pain scores" },
    { metric: "Inflammation Markers", value: "60%", description: "Decrease in inflammatory markers (CRP, ESR)" },
    { metric: "Medication Reduction", value: "50%", description: "Reduction in pain medication dependency" },
    { metric: "Mobility Improvement", value: "80%", description: "Enhanced joint function and mobility" }
  ];

  const treatments = [
    {
      title: "Osteoarthritis Management",
      description: "Comprehensive approach for degenerative joint disease",
      features: [
        "Cartilage protection and regeneration support",
        "Weight management for joint relief",
        "Low-impact exercise and strengthening",
        "Natural anti-inflammatory protocols",
        "Pain management without dependency"
      ]
    },
    {
      title: "Rheumatoid Arthritis Care",
      description: "Integrative approach for autoimmune arthritis",
      features: [
        "Immune system modulation",
        "Anti-inflammatory diet protocols",
        "Stress reduction for flare prevention",
        "Joint protection strategies",
        "Disease progression monitoring"
      ]
    },
    {
      title: "Holistic Joint Health",
      description: "Comprehensive joint wellness program",
      features: [
        "Nutritional optimization for joint health",
        "Herbal medicines for inflammation",
        "Physical therapy and movement",
        "Lifestyle modifications",
        "Long-term joint preservation"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/close-up-old-patient-pain.jpg)"
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl">
                <Shield className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="text-sm font-medium text-white/80 mb-4">SPECIALTY</div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Arthritis Care
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Comprehensive integrative care for osteoarthritis and rheumatoid arthritis through natural healing approaches
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="xl" className="bg-white text-blue-600 hover:bg-white/90">
                Start Your Recovery Journey
              </Button>
              
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Integrative Arthritis Management
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our comprehensive approach to arthritis care combines the best of conventional medicine with proven natural therapies. We address both osteoarthritis and rheumatoid arthritis through personalized treatment plans that focus on reducing inflammation, managing pain naturally, and improving joint function and mobility.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 flex-shrink-0" />
                  <span className="text-foreground">Natural pain and inflammation reduction</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 flex-shrink-0" />
                  <span className="text-foreground">Joint function and mobility improvement</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 flex-shrink-0" />
                  <span className="text-foreground">Reduced dependency on pain medications</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-blue-500 flex-shrink-0" />
                  <span className="text-foreground">Lifestyle optimization for joint health</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-blue-600 mb-4">Types of Arthritis We Treat</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-foreground">Osteoarthritis</h4>
                  <p className="text-sm text-muted-foreground">Degenerative joint disease affecting cartilage and bone</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-foreground">Rheumatoid Arthritis</h4>
                  <p className="text-sm text-muted-foreground">Autoimmune condition causing joint inflammation</p>
                </div>
                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="font-semibold text-foreground">Inflammatory Arthritis</h4>
                  <p className="text-sm text-muted-foreground">Various forms of joint inflammation and pain</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Treatment Programs
            </h2>
            <p className="text-xl text-muted-foreground">
              Specialized care tailored to different types of arthritis
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {treatments.map((treatment, index) => (
              <Card key={index} className="border-blue-200 hover:shadow-xl transition-all duration-300 h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-600">{treatment.title}</CardTitle>
                  <CardDescription className="text-base">
                    {treatment.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {treatment.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Integrative Approach
              </h2>
              <div className="space-y-4">
                {treatmentApproach.map((approach, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <span className="text-foreground">{approach}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Conditions We Address
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {conditions.map((condition, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <Shield className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    <span className="text-foreground font-medium">{condition}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Proven Results in Arthritis Care
            </h2>
            <p className="text-xl text-muted-foreground">
              Real outcomes from our comprehensive arthritis management programs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {successMetrics.map((metric, index) => (
              <Card key={index} className="text-center border-blue-200 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    {index === 0 && <Heart className="h-8 w-8 text-white" />}
                    {index === 1 && <Shield className="h-8 w-8 text-white" />}
                    {index === 2 && <TrendingUp className="h-8 w-8 text-white" />}
                    {index === 3 && <Award className="h-8 w-8 text-white" />}
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">{metric.value}</div>
                  <div className="text-lg font-semibold text-foreground mb-2">{metric.metric}</div>
                  <div className="text-sm text-muted-foreground">{metric.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Your Journey to Better Joint Health
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Take the first step towards natural arthritis relief and improved mobility with our comprehensive care approach.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" className="bg-white text-blue-600 hover:bg-white/90">
              Book Your Assessment
            </Button>
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Download Arthritis Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArthritisPage;
