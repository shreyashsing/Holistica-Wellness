
import { Activity } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const PFTPage = () => {
  return (
    <PageTemplate
      category="Diagnostic Test"
      title="PFT (Pulmonary Function Test)"
      subtitle="Comprehensive lung function assessment"
      overview="These tests measure how well your lungs are working by assessing lung volume, capacity, rates of flow, and gas exchange. PFTs are essential for diagnosing and managing various lung disorders, evaluating lung function before surgical procedures, and monitoring the effectiveness of treatments for chronic respiratory conditions."
      approach={[
        "Lung volume and capacity measurement",
        "Airflow rate assessment",
        "Gas exchange efficiency evaluation",
        "Respiratory muscle strength testing",
        "Bronchodilator response evaluation",
        "Exercise tolerance assessment"
      ]}
      conditions={[
        "Asthma and COPD diagnosis",
        "Pre-surgical lung evaluation",
        "Occupational lung disease screening",
        "Treatment effectiveness monitoring",
        "Respiratory health optimization"
      ]}
      icon={<Activity className="h-12 w-12 text-white" />}
      gradientClass="bg-gradient-to-br from-blue-500 to-cyan-600"
      backgroundImage="/PFT.jpeg"
    />
  );
};

export default PFTPage;
