
import { Activity } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const VitalsPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="Vitals"
      subtitle="Essential body function measurements"
      overview="Routine measurements of your body's most basic functions, including body temperature, pulse rate, respiration rate, and blood pressure. These essential indicators are crucial for detecting or monitoring medical problems and assessing your overall physical functioning."
      approach={[
        "Body temperature measurement",
        "Pulse rate and rhythm assessment",
        "Respiration rate evaluation",
        "Blood pressure monitoring",
        "Oxygen saturation testing",
        "Basic health screening"
      ]}
      conditions={[
        "General health monitoring",
        "Medical problem detection",
        "Pre-procedure assessment",
        "Treatment monitoring",
        "Emergency evaluation"
      ]}
      icon={<Activity className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-green-500 to-emerald-600"
      backgroundImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    />
  );
};

export default VitalsPage;
