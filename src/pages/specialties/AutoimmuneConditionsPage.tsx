
import { Shield } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const AutoimmuneConditionsPage = () => {
  return (
    <PageTemplate
      category="Specialty"
      title="Autoimmune Conditions"
      subtitle="Comprehensive care for autoimmune and inflammatory conditions"
      overview="Our integrative approach to autoimmune conditions focuses on identifying root causes, reducing inflammation, and restoring immune balance through personalized treatment plans that combine conventional medicine with natural healing modalities."
      approach={[
        "Comprehensive immune system assessment",
        "Anti-inflammatory nutrition therapy",
        "Stress reduction and mindfulness practices",
        "Targeted supplementation protocols",
        "Lifestyle modification guidance",
        "Ongoing monitoring and support"
      ]}
      conditions={[
        "Rheumatoid Arthritis",
        "Lupus",
        "Multiple Sclerosis",
        "Inflammatory Bowel Disease",
        "Hashimoto's Thyroiditis",
        "Psoriasis and Psoriatic Arthritis"
      ]}
      icon={<Shield className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-blue-500 to-purple-600"
      backgroundImage="/medical-hero-fighting-coronavirus.jpg"
    />
  );
};

export default AutoimmuneConditionsPage;
