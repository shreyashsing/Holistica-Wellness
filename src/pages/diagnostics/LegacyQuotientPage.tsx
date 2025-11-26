
import { Award } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const LegacyQuotientPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Legacy Quotient"
      subtitle="Work-life alignment and leadership effectiveness assessment"
      overview="An assessment that evaluates the alignment of your work with your personal values, fulfillment, impact, legacy, growth, development, and work-life integration. In a leadership context, it can measure leadership effectiveness and provide a roadmap for personal and professional improvement."
      approach={[
        "Work-value alignment assessment",
        "Personal fulfillment evaluation",
        "Impact and legacy measurement",
        "Growth and development analysis",
        "Work-life integration assessment",
        "Leadership effectiveness evaluation"
      ]}
      conditions={[
        "Career development planning",
        "Leadership effectiveness evaluation",
        "Work-life balance optimization",
        "Personal growth assessment",
        "Professional fulfillment enhancement"
      ]}
      icon={<Award className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-blue-500 to-indigo-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default LegacyQuotientPage;
