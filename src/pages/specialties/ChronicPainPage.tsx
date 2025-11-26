
import { Zap } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const ChronicPainPage = () => {
  return (
    <PageTemplate
      category="Specialty"
      title="Chronic Pain Management"
      subtitle="Comprehensive pain relief through integrative healing approaches"
      overview="Our chronic pain management program addresses both the physical and emotional aspects of pain through evidence-based treatments that reduce inflammation, improve mobility, and enhance quality of life."
      approach={[
        "Comprehensive pain assessment",
        "Physical therapy and movement",
        "Mind-body pain management techniques",
        "Anti-inflammatory protocols",
        "Stress reduction and relaxation",
        "Personalized pain management plans"
      ]}
      conditions={[
        "Fibromyalgia",
        "Chronic Back Pain",
        "Arthritis Pain",
        "Neuropathic Pain",
        "Migraine and Headaches",
        "Joint Pain and Stiffness"
      ]}
      icon={<Zap className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-orange-500 to-red-600"
      backgroundImage="/young-woman-having-neckache-while-working-home.jpg"
    />
  );
};

export default ChronicPainPage;
