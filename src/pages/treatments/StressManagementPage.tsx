
import { Brain } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const StressManagementPage = () => {
  return (
    <PageTemplate
      category="Treatment"
      title="Stress Management"
      subtitle="Holistic approaches to stress reduction and emotional wellbeing"
      overview="Our comprehensive stress management program combines ancient wisdom with modern techniques to help you develop resilience, find balance, and manage stress effectively for improved mental and physical health."
      approach={[
        "Stress assessment and evaluation",
        "Meditation and mindfulness training",
        "Breathing techniques and pranayama",
        "Yoga therapy for stress relief",
        "Counseling and emotional support",
        "Lifestyle modification guidance"
      ]}
      conditions={[
        "Chronic stress and anxiety",
        "Work-related stress",
        "Emotional burnout",
        "Sleep disorders from stress",
        "Relationship stress",
        "Life transition stress"
      ]}
      icon={<Brain className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-purple-500 to-indigo-600"
      backgroundImage="/carefree-sportswoman-with-arms-outstretched-standing-cliff-foggy-weather-copy-space.jpg"
    />
  );
};

export default StressManagementPage;
