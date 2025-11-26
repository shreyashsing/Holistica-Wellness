import { Search } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const DiagnosticsPage = () => {
  return (
    <PageTemplate
      category="Treatment"
      title="Modern Diagnostics"
      subtitle="Precision diagnostics that drive personalized healing and identify root causes"
      overview="Precision diagnostics drive personalized healing by identifying root causes before symptoms arise."
      approach={[
        "Hormonal Mapping, qEEG Brain Mapping",
        "HRV-Nadi Analysis, Gut Microbiome Profiling",
        "DNA Methylation & Biological Age Testing",
        "Mental Health Scales, Inflammation Markers"
      ]}
      conditions={[
        "Preventive Health Screening",
        "Root Cause Analysis",
        "Personalized Treatment Planning",
        "Health Optimization Tracking"
      ]}
      icon={<Search className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-emerald-500 to-teal-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default DiagnosticsPage;