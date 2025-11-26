
import { Clock } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const BloodAgePage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Blood Age"
      subtitle="Biological age assessment through cellular markers"
      overview="This test measures your biological age, which can be a more accurate predictor of health and mortality than your chronological age. It reflects your cellular integrity, organ function, and systemic health, providing personalized insights for health decisions and evaluating the effectiveness of anti-aging interventions."
      approach={[
        "Cellular integrity biomarker analysis",
        "Organ function assessment",
        "Systemic health evaluation",
        "Biological vs chronological age comparison",
        "Anti-aging intervention effectiveness",
        "Longevity optimization planning"
      ]}
      conditions={[
        "Aging assessment and monitoring",
        "Anti-aging treatment evaluation",
        "Health span optimization",
        "Longevity planning",
        "Cellular health assessment"
      ]}
      icon={<Clock className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-amber-500 to-orange-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default BloodAgePage;
