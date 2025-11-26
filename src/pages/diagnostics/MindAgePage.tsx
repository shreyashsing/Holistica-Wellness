
import { Brain } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const MindAgePage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Mind Age"
      subtitle="Cognitive ability and mental sharpness assessment"
      overview="A measurement of your cognitive ability, determined by performance on standardized problem-solving tests that assess verbal and motor skills. This assessment provides a snapshot of your mental sharpness, including memory, attention, and problem-solving, and helps identify areas for cognitive improvement and track changes over time."
      approach={[
        "Standardized cognitive testing",
        "Verbal and motor skill assessment",
        "Memory function evaluation",
        "Attention and focus measurement",
        "Problem-solving ability analysis",
        "Cognitive decline tracking"
      ]}
      conditions={[
        "Cognitive performance assessment",
        "Mental aging evaluation",
        "Memory and attention issues",
        "Cognitive enhancement planning",
        "Dementia risk assessment"
      ]}
      icon={<Brain className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-teal-500 to-cyan-600"
      backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default MindAgePage;
