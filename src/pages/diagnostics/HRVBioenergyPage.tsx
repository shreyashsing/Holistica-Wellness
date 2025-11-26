
import { Zap } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const HRVBioenergyPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="HRV Bioenergy"
      subtitle="VedaPulse technology for energy field assessment"
      overview="Utilizing VedaPulse Analysis, this HRV technology-based solution assesses your body's functional state by analyzing Heart Rate Variability. It evaluates bioenergy levels, dosha and subdosha balance, Agni (digestive fire), Pancha Mahabhuta balance, and organ energy levels. It helps detect imbalances in your energy field and provides tailored recommendations for health support and recovery."
      approach={[
        "VedaPulse HRV technology analysis",
        "Bioenergy level assessment",
        "Dosha and subdosha balance evaluation",
        "Agni (digestive fire) strength measurement",
        "Pancha Mahabhuta elemental balance",
        "Organ-specific energy level analysis"
      ]}
      conditions={[
        "Energy imbalance detection",
        "Digestive function assessment",
        "Constitutional health evaluation",
        "Organ energy optimization",
        "Recovery and wellness planning"
      ]}
      icon={<Zap className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-amber-500 to-yellow-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default HRVBioenergyPage;
