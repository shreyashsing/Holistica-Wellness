
import { Stethoscope } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const DigestiveDisordersPage = () => {
  return (
    <PageTemplate
      category="Specialty"
      title="Digestive Disorders"
      subtitle="Comprehensive digestive health restoration and gut healing"
      overview="Our approach to digestive disorders combines modern gastroenterology with traditional healing wisdom to restore gut health, improve digestion, and address the root causes of digestive dysfunction."
      approach={[
        "Comprehensive digestive system evaluation",
        "Gut microbiome analysis and restoration",
        "Elimination diet protocols",
        "Herbal and nutritional healing",
        "Stress management for gut health",
        "Ongoing digestive wellness support"
      ]}
      conditions={[
        "Irritable Bowel Syndrome (IBS)",
        "Inflammatory Bowel Disease",
        "Acid Reflux and GERD",
        "Food Sensitivities",
        "Leaky Gut Syndrome",
        "Chronic Constipation"
      ]}
      icon={<Stethoscope className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-green-500 to-teal-600"
      backgroundImage="/Gemini_Generated_Image_u5cv26u5cv26u5cv.png"
    />
  );
};

export default DigestiveDisordersPage;
