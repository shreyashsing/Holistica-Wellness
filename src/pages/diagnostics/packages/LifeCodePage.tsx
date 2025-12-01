import { Heart, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const LifeCodePage = () => {
  const inclusions = [
    { name: "Lifestyle Assessment", link: "/diagnostics/lifestyle-assessment" },
    { name: "Blood Test (Basic Profile)", link: "/diagnostics/advanced-blood-profile" },
    { name: "HRV", link: "/diagnostics/hrv" },
    { name: "HRV-NADI", link: "/diagnostics/hrv-nadi" },
    { name: "HRV Bioenergy", link: "/diagnostics/hrv-bioenergy" },
    { name: "Vitals", link: "/diagnostics/vitals" },
    { name: "Lifecoach Report", link: "#" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-emerald-500 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Heart className="h-12 w-12 text-white" />
            </div>
          </div>
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
            HealthCode Package
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            LifeCode
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            Essential health assessment package for lifestyle optimization
          </p>
          <div className="text-5xl font-bold text-white mb-8">₹5,900</div>
        </div>
      </section>

      {/* Package Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                About LifeCode
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                LifeCode is our foundational health assessment package designed to give you comprehensive insights into your lifestyle and cardiovascular health. This package combines essential diagnostic tests with advanced HRV analysis to understand your body's stress response and overall wellness.
              </p>
              <Link to="/#contact">
                <Button variant="healing" size="lg">
                  Book This Package
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            <Card className="p-8 shadow-soft border-healing/20">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-healing">Package Inclusions</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-4">
                  {inclusions.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                      {item.link !== "#" ? (
                        <Link to={item.link} className="text-foreground hover:text-healing transition-colors">
                          {item.name}
                        </Link>
                      ) : (
                        <span className="text-foreground">{item.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose LifeCode?
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive foundation for your wellness journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-healing/20">
              <h3 className="text-lg font-semibold text-healing mb-2">Lifestyle Insights</h3>
              <p className="text-muted-foreground">Comprehensive evaluation of your daily habits and their impact on health</p>
            </Card>
            <Card className="p-6 border-healing/20">
              <h3 className="text-lg font-semibold text-healing mb-2">Heart Health Analysis</h3>
              <p className="text-muted-foreground">Advanced HRV testing to understand your cardiovascular fitness and stress levels</p>
            </Card>
            <Card className="p-6 border-healing/20">
              <h3 className="text-lg font-semibold text-healing mb-2">Expert Guidance</h3>
              <p className="text-muted-foreground">Personalized lifecoach report with actionable recommendations</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Health Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Begin with LifeCode and take the first step towards optimal wellness.
          </p>
          <div className="flex justify-center">
            <Link to="/#contact">
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book LifeCode Package
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LifeCodePage;
