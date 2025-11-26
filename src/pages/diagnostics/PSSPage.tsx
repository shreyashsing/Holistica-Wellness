
import { Brain } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const PSSPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Perceived Stress Scale (PSS)"
      subtitle="Subjective stress perception assessment"
      overview="A widely recognized psychological tool that measures the degree to which situations in your life are appraised as stressful. The PSS evaluates your subjective perception of stress and your ability to cope with stressors over the past month, providing insights into your mental and emotional well-being."
      approach={[
        "Stress perception evaluation",
        "Coping ability assessment",
        "Emotional well-being analysis",
        "Life situation appraisal",
        "Stress management effectiveness",
        "Mental resilience measurement"
      ]}
      conditions={[
        "Stress level assessment",
        "Mental health screening",
        "Coping strategy evaluation",
        "Wellness program planning",
        "Psychological intervention monitoring"
      ]}
      icon={<Brain className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-purple-500 to-indigo-600"
      backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default PSSPage;
