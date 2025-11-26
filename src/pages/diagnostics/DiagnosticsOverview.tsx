
import { Search, Heart, Brain, Activity, Zap, CheckCircle, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const DiagnosticsOverview = () => {
  const diagnosticCategories = [
    {
      title: "Lifestyle & Wellness Assessment",
      icon: <Heart className="h-8 w-8" />,
      tests: [
        { name: "Lifestyle Assessment", href: "/diagnostics/lifestyle-assessment" },
        { name: "Perceived Stress Scale (PSS)", href: "/diagnostics/pss" },
        { name: "Vitals Monitoring", href: "/diagnostics/vitals" },
        { name: "Legacy Quotient", href: "/diagnostics/legacy-quotient" },
        { name: "Life Purpose Quotient", href: "/diagnostics/life-purpose" },
      ],
      gradient: "from-healing to-wellness"
    },
    {
      title: "Advanced Blood & Biomarkers",
      icon: <Activity className="h-8 w-8" />,
      tests: [
        { name: "Advanced Blood Profile", href: "/diagnostics/advanced-blood-profile" },
        { name: "Blood Age Testing", href: "/diagnostics/blood-age" },
        { name: "Tumor Markers", href: "/diagnostics/tumor-markers" },
        { name: "Inflammatory Markers", href: "/diagnostics/inflammatory-markers" },
        { name: "HBEQ Metabolic Rate", href: "/diagnostics/hbeq" },
      ],
      gradient: "from-wellness to-earth"
    },
    {
      title: "Heart & Autonomic Function",
      icon: <Heart className="h-8 w-8" />,
      tests: [
        { name: "Heart Rate Variability (HRV)", href: "/diagnostics/hrv" },
        { name: "HRV-NADI Analysis", href: "/diagnostics/hrv-nadi" },
        { name: "HRV Bioenergy", href: "/diagnostics/hrv-bioenergy" },
        { name: "ECG (Electrocardiogram)", href: "/diagnostics/ecg" },
      ],
      gradient: "from-earth to-healing"
    },
    {
      title: "Brain & Cognitive Assessment",
      icon: <Brain className="h-8 w-8" />,
      tests: [
        { name: "QEEG Brain Mapping", href: "/diagnostics/qeeg" },
        { name: "Mind Age Assessment", href: "/diagnostics/mind-age" },
        { name: "PHQ-9 Depression Scale", href: "/diagnostics/phq9" },
      ],
      gradient: "from-healing to-wellness"
    },
    {
      title: "Physical & Cellular Health",
      icon: <Zap className="h-8 w-8" />,
      tests: [
        { name: "Pulmonary Function Test", href: "/diagnostics/pft" },
        { name: "Fitness Test (8 Parameter)", href: "/diagnostics/fitness-test" },
        { name: "DNA Telomere Assay", href: "/diagnostics/telomere" },
        { name: "Gut Microbiome Test", href: "/diagnostics/gut-microbiome-test" },
      ],
      gradient: "from-wellness to-earth"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-healing via-wellness to-earth py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl">
                <Search className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="text-sm font-medium text-white/80 mb-4">DIAGNOSTICS</div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Precision Diagnostics for Personalized Healing
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Comprehensive diagnostic services with 21 specialized tests that identify root causes before symptoms arise, enabling targeted interventions for optimal health outcomes.
            </p>
            <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
              Book Your Comprehensive Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Beyond Traditional Diagnostics
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our advanced diagnostic approach combines cutting-edge technology with holistic assessment methods to provide a complete picture of your health. We go beyond symptoms to uncover the root causes of imbalance and dysfunction across 21 specialized diagnostic tests.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Early disease detection and prevention</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Personalized treatment planning</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Integrative mind-body assessment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing flex-shrink-0" />
                  <span className="text-foreground">Continuous health optimization tracking</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-healing-light to-wellness-light rounded-lg p-8">
              <h3 className="text-xl font-bold text-healing mb-4">21 Comprehensive Tests Available</h3>
              <p className="text-muted-foreground mb-4">
                Our diagnostic suite covers every aspect of health and wellness, from lifestyle assessment to advanced genetic analysis.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Lifestyle and wellness evaluation</li>
                <li>• Advanced blood and biomarker analysis</li>
                <li>• Heart rate variability and autonomic function</li>
                <li>• Brain mapping and cognitive assessment</li>
                <li>• Physical fitness and cellular health testing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic Categories */}
      <section className="py-16 bg-gradient-to-r from-healing-light to-wellness-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Complete Diagnostic Categories
            </h2>
            <p className="text-xl text-muted-foreground">
              21 specialized tests across 5 comprehensive categories of health assessment
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {diagnosticCategories.map((category, index) => (
              <Card key={index} className="border-healing/20 hover:shadow-xl transition-all duration-300 group h-full">
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform text-white`}>
                    {category.icon}
                  </div>
                  <CardTitle className="text-lg text-center text-healing">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-3">
                    {category.tests.map((test, testIndex) => (
                      <Link
                        key={testIndex}
                        to={test.href}
                        className="block p-3 rounded-lg hover:bg-healing-light transition-colors group/item"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground group-hover/item:text-healing">
                            {test.name}
                          </span>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover/item:text-healing group-hover/item:translate-x-1 transition-all" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Diagnostic Process
            </h2>
            <p className="text-xl text-muted-foreground">
              A systematic approach to comprehensive health assessment
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Initial Consultation", desc: "Detailed health history and goal setting with our specialists" },
              { step: "02", title: "Comprehensive Testing", desc: "Complete diagnostic workup tailored to your individual needs" },
              { step: "03", title: "Analysis & Integration", desc: "Expert interpretation of all test results in an integrated approach" },
              { step: "04", title: "Personalized Report", desc: "Detailed findings with actionable recommendations for optimal health" }
            ].map((phase, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-healing to-wellness rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-lg">{phase.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{phase.title}</h3>
                <p className="text-sm text-muted-foreground">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Discover Your Complete Health Picture?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Book your comprehensive diagnostic assessment and take the first step towards optimal health with our 21 specialized tests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
              Book Comprehensive Assessment
            </Button>
            {/* <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Learn About Our Tests
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DiagnosticsOverview;
