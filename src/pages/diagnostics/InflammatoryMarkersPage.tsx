
import { Shield } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const InflammatoryMarkersPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Inflammatory Markers"
      subtitle="Inflammation detection and monitoring"
      overview="Blood tests (e.g., C-reactive protein (CRP), erythrocyte sedimentation rate (ESR), plasma viscosity (PV), procalcitonin (PCT)) used to detect inflammation in the body, which can be caused by infections, autoimmune conditions, and cancers. They help diagnose or monitor inflammatory conditions and assess response to treatment."
      approach={[
        "C-reactive protein (CRP) measurement",
        "Erythrocyte sedimentation rate (ESR) testing",
        "Plasma viscosity (PV) assessment",
        "Procalcitonin (PCT) evaluation",
        "Inflammatory condition monitoring",
        "Treatment response assessment"
      ]}
      conditions={[
        "Infection detection and monitoring",
        "Autoimmune condition assessment",
        "Cancer-related inflammation",
        "Treatment effectiveness evaluation",
        "Disease progression monitoring"
      ]}
      icon={<Shield className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-orange-500 to-red-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default InflammatoryMarkersPage;
