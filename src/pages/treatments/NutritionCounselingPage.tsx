
import { Apple } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const NutritionCounselingPage = () => {
  return (
    <PageTemplate
      category="Treatment"
      title="Nutrition Counseling"
      subtitle="Personalized nutrition therapy for optimal health and healing"
      overview="Our nutrition counseling combines evidence-based nutritional science with Ayurvedic dietary principles to create personalized nutrition plans that support your healing journey and promote long-term wellness."
      approach={[
        "Comprehensive nutritional assessment",
        "Personalized meal planning",
        "Ayurvedic dietary guidelines",
        "Supplement recommendations",
        "Cooking and preparation guidance",
        "Ongoing nutritional support"
      ]}
      conditions={[
        "Weight management",
        "Digestive health optimization",
        "Diabetes and metabolic disorders",
        "Heart health support",
        "Autoimmune nutrition therapy",
        "Sports nutrition"
      ]}
      icon={<Apple className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-green-500 to-emerald-600"
      backgroundImage="/close-up-nutritionist-writing-prescription.jpg"
    />
  );
};

export default NutritionCounselingPage;
