
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle } from "lucide-react";
import PatientTestimonials from "@/components/PatientTestimonials";

interface PageTemplateProps {
  title: string;
  subtitle: string;
  overview: string;
  approach?: string[];
  conditions?: string[];
  icon: ReactNode;
  gradientClass: string;
  category: string;
  backgroundImage?: string;
}

const PageTemplate = ({
  title,
  subtitle,
  overview,
  approach = [],
  conditions = [],
  icon,
  gradientClass,
  category,
  backgroundImage
}: PageTemplateProps) => {
  // Ensure arrays are never undefined
  const safeApproach = approach || [];
  const safeConditions = conditions || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className={`relative py-20 lg:py-32 overflow-hidden ${backgroundImage ? '' : gradientClass}`}>
        {backgroundImage && (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${backgroundImage}')` }}
          ></div>
        )}
        <div className={`absolute inset-0 ${backgroundImage ? 'bg-black/40' : ''}`}></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              {icon}
            </div>
          </div>
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
            {category}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Approach
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {overview}
              </p>
              <a
                href="https://calendly.com/drdharmeshshah/consultation"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="healing" size="lg">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
            {safeApproach.length > 0 && (
              <Card className="p-8 shadow-soft border-healing/20">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl text-healing">Treatment Methods</CardTitle>
                  <CardDescription>Our comprehensive approach includes:</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <ul className="space-y-3">
                    {safeApproach.map((item, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Conditions Section */}
      {safeConditions.length > 0 && (
        <section className="py-16 bg-healing-light">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Conditions We Treat
              </h2>
              <p className="text-xl text-muted-foreground">
                Comprehensive care for various health challenges
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeConditions.map((condition, index) => (
                <Card key={index} className="p-6 border-healing/20 hover:shadow-healing transition-all duration-300">
                  <h3 className="text-lg font-semibold text-healing mb-2">{condition}</h3>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Patient Testimonials Section */}
      <PatientTestimonials specialtyFilter={category} maxItems={4} />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Take the Next Step
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Experience personalized care that addresses your unique health needs.
          </p>
          <div className="flex justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book Consultation
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PageTemplate;
