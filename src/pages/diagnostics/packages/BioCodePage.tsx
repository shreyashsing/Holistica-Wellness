import { Dna, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const BioCodePage = () => {
  const inclusions = [
    { name: "Lifestyle Assessment", link: "/diagnostics/lifestyle-assessment" },
    { name: "Blood Test (Advanced Profile)", link: "/diagnostics/advanced-blood-profile" },
    { name: "HRV", link: "/diagnostics/hrv" },
    { name: "HRV-NADI", link: "/diagnostics/hrv-nadi" },
    { name: "HRV Bioenergy", link: "/diagnostics/hrv-bioenergy" },
    { name: "PFT", link: "/diagnostics/pft" },
    { name: "Fitness Test (8 Parameters)", link: "/diagnostics/fitness-test" },
    { name: "ECG", link: "/diagnostics/ecg" },
    { name: "Perceived Stress Scale", link: "/diagnostics/pss" },
    { name: "Blood Age", link: "/diagnostics/blood-age" },
    { name: "Mind Age", link: "/diagnostics/mind-age" },
    { name: "Vitals", link: "/diagnostics/vitals" },
    { name: "Lifecoach Consultation", link: "#" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-violet-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Dna className="h-12 w-12 text-white" />
            </div>
          </div>
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
            HealthCode Package
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            BioCode
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            Advanced biological aging and comprehensive health assessment
          </p>
          <div className="text-5xl font-bold text-white mb-8">₹18,900</div>
        </div>
      </section>

      {/* Package Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                About BioCode
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                BioCode introduces advanced biological age assessment with our comprehensive Blood Age and Mind Age analysis. This package provides deep insights into how your body is aging at the cellular level and includes personalized lifecoach consultation for actionable wellness strategies.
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
              Why Choose BioCode?
            </h2>
            <p className="text-xl text-muted-foreground">
              Understand your biological age and optimize wellness
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-healing/20">
              <h3 className="text-lg font-semibold text-healing mb-2">Biological Age Analysis</h3>
              <p className="text-muted-foreground">Blood Age and Mind Age testing to understand cellular aging</p>
            </Card>
            <Card className="p-6 border-healing/20">
              <h3 className="text-lg font-semibold text-healing mb-2">Advanced Blood Profile</h3>
              <p className="text-muted-foreground">Comprehensive biomarker analysis for complete health insights</p>
            </Card>
            <Card className="p-6 border-healing/20">
              <h3 className="text-lg font-semibold text-healing mb-2">Expert Consultation</h3>
              <p className="text-muted-foreground">One-on-one lifecoach consultation for personalized guidance</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Discover Your Biological Age
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Unlock insights into cellular aging and optimize your health with BioCode.
          </p>
          <div className="flex justify-center">
            <Link to="/#contact">
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book BioCode Package
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BioCodePage;
