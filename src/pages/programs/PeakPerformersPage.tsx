import { Zap } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const PeakPerformersPage = () => {
  return (
    <PageTemplate
      category="Program"
      title="Peak Performers Program"
      subtitle="Neuro-optimization and lifestyle upgrade program for leaders and high performers"
      overview="A neuro-optimization and lifestyle upgrade program designed for leaders, founders, and high performers seeking sustainable peak performance."
      approach={[
        "qEEG Brain Mapping + Cognitive Resilience Protocol",
        "Sleep-Hormone-Performance Reset",
        "Mental Clarity Coaching + Energy Mastery Tools",
        "Longevity Stack + Nootropic Optimization"
      ]}
      conditions={[
        "Executive Performance Enhancement",
        "Cognitive Optimization",
        "Stress Management for Leaders",
        "Sustainable High Performance"
      ]}
      icon={<Zap className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-orange-500 to-red-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default PeakPerformersPage;