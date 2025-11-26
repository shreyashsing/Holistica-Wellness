
import { TrendingUp } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const MetabolicAssessmentPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Metabolic Assessment"
      subtitle="Comprehensive evaluation of metabolic health and function"
      overview="Our metabolic assessment provides a detailed evaluation of your body's metabolic processes, helping identify imbalances and optimize your metabolic health for better energy, weight management, and overall wellness."
      approach={[
        "Resting metabolic rate analysis",
        "Body composition evaluation",
        "Insulin sensitivity testing",
        "Thyroid function assessment",
        "Nutrient metabolism analysis",
        "Metabolic syndrome screening"
      ]}
      conditions={[
        "Weight management challenges",
        "Metabolic syndrome",
        "Diabetes risk assessment",
        "Energy and fatigue issues",
        "Athletic performance optimization",
        "Hormonal imbalances"
      ]}
      icon={<TrendingUp className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-green-500 to-teal-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default MetabolicAssessmentPage;
