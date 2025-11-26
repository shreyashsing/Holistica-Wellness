
import { Microscope } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const GutMicrobiomeTestPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Gut Microbiome Test"
      subtitle="Comprehensive gut health and microbiome analysis"
      overview="Analyzes the microbes in a stool sample to assess the balance and diversity of your gut microbiome. This test provides insights into your digestion, immune system, metabolism, mood, stress levels, and sleep quality, and can help identify gut imbalances or food sensitivities."
      approach={[
        "Microbial diversity assessment",
        "Gut microbiome balance evaluation",
        "Digestive function analysis",
        "Immune system correlation",
        "Metabolism and mood connection",
        "Food sensitivity identification"
      ]}
      conditions={[
        "Digestive disorders and IBS",
        "Food sensitivities and allergies",
        "Immune system dysfunction",
        "Mood and mental health issues",
        "Metabolic health optimization"
      ]}
      icon={<Microscope className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-emerald-500 to-green-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default GutMicrobiomeTestPage;
