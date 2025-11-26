
import { Dna } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const DNATelomerePage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="DNA Telomere Assay"
      subtitle="Cellular aging and health assessment"
      overview="Measures the length of telomeres, the protective caps at the ends of your chromosomes. Telomere length reflects cellular health and tracks bodily wear, serving as a key biomarker for biological aging and providing insights into age-related disease risk."
      approach={[
        "Telomere length measurement",
        "Cellular health assessment",
        "Biological aging evaluation",
        "Age-related disease risk analysis",
        "Cellular wear and tear tracking",
        "Longevity biomarker assessment"
      ]}
      conditions={[
        "Cellular aging assessment",
        "Age-related disease risk evaluation",
        "Longevity optimization",
        "Anti-aging treatment monitoring",
        "Health span evaluation"
      ]}
      icon={<Dna className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-purple-500 to-pink-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default DNATelomerePage;
