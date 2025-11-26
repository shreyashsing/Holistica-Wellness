
import { Target } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const LifePurposeQuotientPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Life Purpose Quotient"
      subtitle="Life meaning and purpose assessment"
      overview="A psychological self-assessment tool designed to evaluate your sense of purpose or meaning in life. Studies link a strong sense of purpose to better physical and mental health, and this assessment can help foster self-awareness, clarity, motivation, and overall well-being."
      approach={[
        "Life purpose and meaning evaluation",
        "Self-awareness enhancement",
        "Motivation and clarity assessment",
        "Well-being correlation analysis",
        "Personal growth identification",
        "Life satisfaction measurement"
      ]}
      conditions={[
        "Life purpose clarity",
        "Personal growth planning",
        "Mental health and well-being",
        "Motivation enhancement",
        "Life satisfaction improvement"
      ]}
      icon={<Target className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-violet-500 to-purple-600"
      backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default LifePurposeQuotientPage;
