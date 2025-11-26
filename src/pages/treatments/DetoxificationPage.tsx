
import { Droplet } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const DetoxificationPage = () => {
  return (
    <PageTemplate
      category="Treatment"
      title="Detoxification Programs"
      subtitle="Comprehensive detox programs for optimal health and rejuvenation"
      overview="Our detoxification programs combine traditional Ayurvedic Panchakarma with modern detox methods to eliminate toxins, restore balance, and rejuvenate your body's natural healing capacity."
      approach={[
        "Comprehensive toxin assessment",
        "Ayurvedic Panchakarma therapies",
        "Nutritional detoxification protocols",
        "Herbal cleansing support",
        "Lifestyle detox guidance",
        "Post-detox maintenance plans"
      ]}
      conditions={[
        "Chronic fatigue",
        "Digestive issues",
        "Skin problems",
        "Mental fog and clarity",
        "Environmental toxin exposure",
        "General wellness enhancement"
      ]}
      icon={<Droplet className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-blue-500 to-cyan-600"
      backgroundImage="/hand-squeezing-lemon-into-glass-jar-with-water-side-view-wooden-yard-table.jpg"
    />
  );
};

export default DetoxificationPage;
