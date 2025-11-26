
import { Dumbbell } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const FitnessTestPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Fitness Test (8 Parameter)"
      subtitle="Comprehensive physical fitness assessment"
      overview="A comprehensive assessment of your physical fitness across eight key parameters: Flexibility, Endurance, Balance, Coordination, Posture, Nutrition, Body Mechanics, and Strength. This test evaluates your capability to perform daily tasks vigorously and identifies areas for targeted improvement in your physical well-being."
      approach={[
        "Flexibility and range of motion testing",
        "Cardiovascular endurance assessment",
        "Balance and stability evaluation",
        "Coordination and motor skills analysis",
        "Postural alignment examination",
        "Nutritional status evaluation",
        "Body mechanics assessment",
        "Muscular strength and power testing"
      ]}
      conditions={[
        "General fitness assessment",
        "Athletic performance optimization",
        "Injury prevention planning",
        "Rehabilitation progress monitoring",
        "Age-related fitness evaluation"
      ]}
      icon={<Dumbbell className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-orange-500 to-red-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default FitnessTestPage;
