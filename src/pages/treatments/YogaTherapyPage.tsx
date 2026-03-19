import { Smile } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const YogaTherapyPage = () => {
  return (
    <PageTemplate
      category="Treatment"
      title="Yoga Therapy"
      subtitle="Therapeutic application of classical yoga for physical, emotional, and energetic balance"
      overview="Experience the therapeutic power of classical yoga, tailored to restore physical, emotional, and energetic balance."
      approach={[
        "Disease-Specific Yoga (Diabetes, Hypertension, Fertility)",
        "Restorative & Trauma-Informed Yoga",
        "Breathwork (Pranayama) & Alignment-Focused Asanas",
        "Chair Yoga for Seniors/Low-Mobility Individuals"
      ]}
      conditions={[
        "Chronic Disease Management",
        "Stress and Anxiety Relief",
        "Mobility and Flexibility Enhancement",
        "Emotional Trauma Recovery"
      ]}
      icon={<Smile className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-purple-500 to-pink-500"
      backgroundImage="/YOGA.jpeg"
    />
  );
};

export default YogaTherapyPage;