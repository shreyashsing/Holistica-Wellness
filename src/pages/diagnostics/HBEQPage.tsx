
import { Calculator } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const HBEQPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="HBEQ (Harris-Benedict Equation)"
      subtitle="Basal metabolic rate and caloric needs assessment"
      overview="A method used to estimate your Basal Metabolic Rate (BMR), which is the number of calories your body needs to perform basic functions at rest. This estimated BMR can be adjusted for activity level to approximate your daily caloric intake for weight maintenance or to assess your energy metabolic state."
      approach={[
        "Basal Metabolic Rate (BMR) calculation",
        "Activity level adjustment",
        "Daily caloric needs estimation",
        "Energy metabolism assessment",
        "Weight management planning",
        "Nutritional requirement evaluation"
      ]}
      conditions={[
        "Weight management and obesity",
        "Metabolic rate assessment",
        "Nutritional planning",
        "Energy balance evaluation",
        "Athletic performance optimization"
      ]}
      icon={<Calculator className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-slate-500 to-gray-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default HBEQPage;
