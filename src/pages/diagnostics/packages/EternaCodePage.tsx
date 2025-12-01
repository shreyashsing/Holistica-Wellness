import { Gem, CheckCircle, ArrowRight, Sparkles, Heart, Brain } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const EternaCodePage = () => {
  const inclusions = [
    { name: "Lifestyle Assessment", link: "/diagnostics/lifestyle-assessment" },
    { name: "Advanced Blood Profile", link: "/diagnostics/advanced-blood-profile" },
    { name: "HRV", link: "/diagnostics/hrv" },
    { name: "HRV-NADI", link: "/diagnostics/hrv-nadi" },
    { name: "HRV Bioenergy", link: "/diagnostics/hrv-bioenergy" },
    { name: "PFT", link: "/diagnostics/pft" },
    { name: "Fitness Test (8 Parameters)", link: "/diagnostics/fitness-test" },
    { name: "ECG", link: "/diagnostics/ecg" },
    { name: "Perceived Stress Scale", link: "/diagnostics/pss" },
    { name: "Blood Age", link: "/diagnostics/blood-age" },
    { name: "Mind Age", link: "/diagnostics/mind-age" },
    { name: "PHQ-9", link: "/diagnostics/phq9" },
    { name: "qEEG", link: "/diagnostics/qeeg" },
    { name: "Tumor Markers", link: "/diagnostics/tumor-markers" },
    { name: "Inflammatory Markers", link: "/diagnostics/inflammatory-markers" },
    { name: "DNA Telomere Assay", link: "/diagnostics/dna-telomere" },
    { name: "Gut Microbiome Test", link: "/diagnostics/gut-microbiome-test" },
    { name: "Legacy Quotient", link: "/diagnostics/legacy-quotient" },
    { name: "Vitals", link: "/diagnostics/vitals" },
    { name: "Lifecoach Consultation", link: "#" }
  ];

  const targetAudience = [
    "High-achieving professionals who want to reverse biological aging",
    "Biohackers and longevity pioneers ready to optimize every layer of their being",
    "People with family history of chronic disease seeking ultra-personalized prevention",
    "Individuals on a deep inner journey—those integrating spiritual, energetic, and physical health",
    "Wellness investors seeking cutting-edge diagnostics and elite health planning",
    "Those who wish to age youthfully, perform with passion, and live purposefully"
  ];

  const uniqueFeatures = [
    {
      icon: <Gem className="h-6 w-6 text-healing" />,
      title: "DNA Telomere Testing",
      description: "The gold standard for longevity prediction"
    },
    {
      icon: <Brain className="h-6 w-6 text-healing" />,
      title: "qEEG Brain Mapping",
      description: "Decode your cognitive potential and emotional regulation"
    },
    {
      icon: <Heart className="h-6 w-6 text-healing" />,
      title: "Gut Microbiome + Inflammatory Analysis",
      description: "Your inner terrain determines your future health"
    },
    {
      icon: <Sparkles className="h-6 w-6 text-healing" />,
      title: "Legacy Quotient",
      description: "Understand your energetic resonance with purpose and impact"
    },
    {
      icon: <Gem className="h-6 w-6 text-healing" />,
      title: "Energy Body Assessment",
      description: "Scientific + subtle diagnostics fused (HRV + Chakras)"
    },
    {
      icon: <Sparkles className="h-6 w-6 text-healing" />,
      title: "Comprehensive Framework",
      description: "Peak performance, prevention, and regeneration"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Gem className="h-12 w-12 text-white" />
            </div>
          </div>
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
            HealthCode Package - Ultimate
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            EternaCode
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
            The DNA-Driven Diagnostic for Regenerative Longevity
          </p>
          <div className="text-5xl font-bold text-white mb-8">₹69,000</div>
        </div>
      </section>

      {/* Preface Section */}
      <section className="py-16 bg-gradient-to-br from-healing-light to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
            The Future of Longevity is Cellular & Spiritual
          </h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              We are not just aging—we are regenerating every day. But the speed, direction, and quality of that regeneration depends on far more than food or fitness—it's rooted in our DNA, energy flow, mental clarity, and spiritual fulfillment.
            </p>
            <p>
              ETERNACODE is the most advanced diagnostic offering by Holistica World. It goes to the deepest layers—genetic, cellular, emotional, energetic, and existential—to offer you a complete longevity blueprint. From your DNA telomere length to your chakra coherence, from brain mapping to gut diversity, from tumor markers to life purpose insights—we leave no stone unturned.
            </p>
            <p className="font-semibold text-healing">
              This is not for everyone. It is for the few who are committed to living long, performing powerfully, and leaving a legacy. If longevity is your intention, ETERNACODE is your initiation.
            </p>
          </div>
        </div>
      </section>

      {/* Package Inclusions */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tests Included in EternaCode
            </h2>
            <p className="text-xl text-muted-foreground">
              The most comprehensive health assessment available
            </p>
          </div>
          <Card className="p-8 shadow-soft border-healing/20 max-w-3xl mx-auto">
            <CardContent className="p-0">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div className="text-center mt-8">
            <Link to="/contact">
              <Button variant="healing" size="lg">
                Book EternaCode Package
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Who Is This For Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Who Is EternaCode For?
            </h2>
            <p className="text-xl text-muted-foreground">
              For Visionary Individuals
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {targetAudience.map((item, index) => (
              <Card key={index} className="p-6 border-healing/20">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-healing mt-0.5 flex-shrink-0" />
                  <p className="text-foreground">{item}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes It Unmatched */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Makes EternaCode Unmatched
            </h2>
            <p className="text-xl text-muted-foreground">
              The ultimate in diagnostic excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uniqueFeatures.map((feature, index) => (
              <Card key={index} className="p-6 border-healing/20 hover:shadow-lg transition-shadow">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-healing mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Live Beyond Age. Evolve Your Biology. Embody Your Legacy.
          </h2>
          <p className="text-xl text-white/90 mb-4 leading-relaxed">
            ETERNACODE isn't just about testing—it's about transforming.
          </p>
          <p className="text-lg text-white/80 mb-8">
            If you're ready to understand yourself at the cellular, cognitive, energetic, and soulful level—this is your gateway.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Choose EternaCode
              </Button>
            </Link>
          </div>
          <p className="text-white/90 mt-8 italic">
            Choose to age consciously, regenerate deeply, and lead powerfully.
          </p>
        </div>
      </section>

      {/* Footer Tagline */}
      <section className="py-8 bg-gradient-to-br from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl text-white font-semibold">
            HOLISTICA WORLD | HEALTHCODE – Where Science Meets Soul.
          </p>
        </div>
      </section>
    </div>
  );
};

export default EternaCodePage;
