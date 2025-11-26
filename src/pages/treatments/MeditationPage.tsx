import { Circle } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const MeditationPage = () => {
  return (
    <PageTemplate
      category="Treatment"
      title="Meditation & Mindfulness"
      subtitle="Multi-tradition meditation approach for inner transformation and clarity"
      overview="Explore a multi-tradition meditation approach to calm the nervous system, enhance clarity, and enable inner transformation."
      approach={[
        "Guided Meditations (Chakra, Breath, Body Scan)",
        "Yogic, Buddhist, and Vedic Contemplative Methods",
        "Biofeedback-Integrated Meditation (HRV-Linked)",
        "Mindful Journaling and Awareness Coaching"
      ]}
      conditions={[
        "Stress Reduction",
        "Enhanced Mental Clarity",
        "Emotional Regulation",
        "Spiritual Growth"
      ]}
      icon={<Circle className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-indigo-500 to-purple-600"
      backgroundImage="/close-up-kid-meditating-mat.jpg"
    />
  );
};

export default MeditationPage;