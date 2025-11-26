
import { Brain } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const PHQ9Page = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="PHQ-9 (Patient Health Questionnaire-9)"
      subtitle="Depression screening and severity assessment"
      overview="A multipurpose instrument used for screening, diagnosing, monitoring, and measuring the severity of depression. It helps clinicians identify and assess major depressive symptoms, track treatment progress, and make informed decisions about depression management and care."
      approach={[
        "Depression symptom screening",
        "Severity level assessment",
        "Treatment response monitoring",
        "Major depressive episode identification",
        "Risk factor evaluation",
        "Clinical decision support"
      ]}
      conditions={[
        "Depression screening and diagnosis",
        "Mental health assessment",
        "Treatment effectiveness monitoring",
        "Suicide risk evaluation",
        "Psychological intervention planning"
      ]}
      icon={<Brain className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-slate-500 to-gray-600"
      backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default PHQ9Page;
