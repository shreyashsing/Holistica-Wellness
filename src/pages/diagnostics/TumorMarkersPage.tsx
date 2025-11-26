
import { Shield } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const TumorMarkersPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Tumor Markers"
      subtitle="Cancer biomarker detection and monitoring"
      overview="Substances found in your body, produced by cancer cells or healthy cells in response to cancer. These biomarkers provide important information about cancer, such as which treatment may work best, whether current treatment is effective, how aggressive the cancer type is, and if cancer has recurred."
      approach={[
        "Cancer biomarker identification",
        "Treatment response assessment",
        "Cancer aggressiveness evaluation",
        "Recurrence detection",
        "Prognosis determination",
        "Risk stratification"
      ]}
      conditions={[
        "Cancer screening and detection",
        "Treatment effectiveness monitoring",
        "Cancer recurrence surveillance",
        "Prognosis assessment",
        "High-risk individual screening"
      ]}
      icon={<Shield className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-red-500 to-rose-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default TumorMarkersPage;
