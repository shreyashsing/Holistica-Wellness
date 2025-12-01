
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import PatientStoriesPage from "./pages/PatientStoriesPage";
import NotFound from "./pages/NotFound";

// Treatment pages
import AyurvedaPage from "./pages/treatments/AyurvedaPage";
import YogaTherapyPage from "./pages/treatments/YogaTherapyPage";
import MeditationPage from "./pages/treatments/MeditationPage";
import NutritionCounselingPage from "./pages/treatments/NutritionCounselingPage";
import DetoxificationPage from "./pages/treatments/DetoxificationPage";
import PhysicalTherapyPage from "./pages/treatments/PhysicalTherapyPage";
import StressManagementPage from "./pages/treatments/StressManagementPage";
import CounselingPage from "./pages/treatments/CounselingPage";
import HydrogenPage from "./pages/treatments/HydrogenPage";
import DiagnosticsPage from "./pages/treatments/DiagnosticsPage";

// Specialty pages
import DiabetesPage from "./pages/specialties/DiabetesPage";
import ThyroidPage from "./pages/specialties/ThyroidPage";
import HypertensionPage from "./pages/specialties/HypertensionPage";
import DigestiveDisordersPage from "./pages/specialties/DigestiveDisordersPage";
import AutoimmuneConditionsPage from "./pages/specialties/AutoimmuneConditionsPage";
import ChronicPainPage from "./pages/specialties/ChronicPainPage";
import MentalHealthPage from "./pages/specialties/MentalHealthPage";
import AsthmaPage from "./pages/specialties/AsthmaPage";
import ArthritisPage from "./pages/specialties/ArthritisPage";
import ObesityPage from "./pages/specialties/ObesityPage";
import InsomniaPage from "./pages/specialties/InsomniaPage";
import MigrainePage from "./pages/specialties/MigrainePage";
import PCODPage from "./pages/specialties/PCODPage";

// Program pages
import LongevityPage from "./pages/programs/LongevityPage";
import LongevityOptimizationPage from "./pages/programs/LongevityOptimizationPage";
import FertilityPage from "./pages/programs/FertilityPage";
import FertilityProgramPage from "./pages/programs/FertilityProgramPage";
import OncoCarePage from "./pages/programs/OncoCarePage";
import PeakPerformersPage from "./pages/programs/PeakPerformersPage";
import HealthRetreatsPage from "./pages/programs/HealthRetreatsPage";

// Diagnostic pages
import DiagnosticsOverview from "./pages/diagnostics/DiagnosticsOverview";
import LifestyleAssessmentPage from "./pages/diagnostics/LifestyleAssessmentPage";
import AdvancedBloodProfilePage from "./pages/diagnostics/AdvancedBloodProfilePage";
import HRVPage from "./pages/diagnostics/HRVPage";
import HRVNADIPage from "./pages/diagnostics/HRVNADIPage";
import HRVBioenergyPage from "./pages/diagnostics/HRVBioenergyPage";
import PFTPage from "./pages/diagnostics/PFTPage";
import FitnessTestPage from "./pages/diagnostics/FitnessTestPage";
import ECGPage from "./pages/diagnostics/ECGPage";
import PSSPage from "./pages/diagnostics/PSSPage";
import BloodAgePage from "./pages/diagnostics/BloodAgePage";
import QEEGPage from "./pages/diagnostics/QEEGPage";
import MindAgePage from "./pages/diagnostics/MindAgePage";
import PHQ9Page from "./pages/diagnostics/PHQ9Page";
import VitalsPage from "./pages/diagnostics/VitalsPage";
import TumorMarkersPage from "./pages/diagnostics/TumorMarkersPage";
import InflammatoryMarkersPage from "./pages/diagnostics/InflammatoryMarkersPage";
import DNATelomerePage from "./pages/diagnostics/DNATelomerePage";
import GutMicrobiomeTestPage from "./pages/diagnostics/GutMicrobiomeTestPage";
import LegacyQuotientPage from "./pages/diagnostics/LegacyQuotientPage";
import HBEQPage from "./pages/diagnostics/HBEQPage";
import LifePurposeQuotientPage from "./pages/diagnostics/LifePurposeQuotientPage";
import MetabolicAssessmentPage from "./pages/diagnostics/MetabolicAssessmentPage";

// Diagnostic Package pages
import LifeCodePage from "./pages/diagnostics/packages/LifeCodePage";
import VitalCodePage from "./pages/diagnostics/packages/VitalCodePage";
import BioCodePage from "./pages/diagnostics/packages/BioCodePage";
import NeuroCodePage from "./pages/diagnostics/packages/NeuroCodePage";
import LongevityCodePage from "./pages/diagnostics/packages/LongevityCodePage";
import EternaCodePage from "./pages/diagnostics/packages/EternaCodePage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Layout><Outlet /></Layout>}>
              <Route index element={<Index />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="patient-stories" element={<PatientStoriesPage />} />
              
              {/* Treatment Routes */}
              <Route path="treatments/ayurveda" element={<AyurvedaPage />} />
              <Route path="treatments/yoga-therapy" element={<YogaTherapyPage />} />
              <Route path="treatments/meditation" element={<MeditationPage />} />
              <Route path="treatments/nutrition-counseling" element={<NutritionCounselingPage />} />
              <Route path="treatments/detoxification" element={<DetoxificationPage />} />
              <Route path="treatments/physical-therapy" element={<PhysicalTherapyPage />} />
              <Route path="treatments/stress-management" element={<StressManagementPage />} />
              <Route path="treatments/counseling" element={<CounselingPage />} />
              <Route path="treatments/hydrogen" element={<HydrogenPage />} />
              <Route path="treatments/diagnostics" element={<DiagnosticsPage />} />
              
              {/* Specialty Routes */}
              <Route path="specialties/diabetes" element={<DiabetesPage />} />
              <Route path="specialties/thyroid" element={<ThyroidPage />} />
              <Route path="specialties/hypertension" element={<HypertensionPage />} />
              <Route path="specialties/digestive-disorders" element={<DigestiveDisordersPage />} />
              <Route path="specialties/autoimmune-conditions" element={<AutoimmuneConditionsPage />} />
              <Route path="specialties/chronic-pain" element={<ChronicPainPage />} />
              <Route path="specialties/mental-health" element={<MentalHealthPage />} />
              <Route path="specialties/asthma" element={<AsthmaPage />} />
              <Route path="specialties/arthritis" element={<ArthritisPage />} />
              <Route path="specialties/obesity" element={<ObesityPage />} />
              <Route path="specialties/insomnia" element={<InsomniaPage />} />
              <Route path="specialties/migraine" element={<MigrainePage />} />
              <Route path="specialties/pcod" element={<PCODPage />} />
              
              {/* Program Routes */}
              <Route path="programs/longevity" element={<LongevityPage />} />
              <Route path="programs/longevity-optimization" element={<LongevityOptimizationPage />} />
              <Route path="programs/fertility" element={<FertilityPage />} />
              <Route path="programs/fertility-program" element={<FertilityProgramPage />} />
              <Route path="programs/onco-care" element={<OncoCarePage />} />
              <Route path="programs/peak-performers" element={<PeakPerformersPage />} />
              <Route path="programs/health-retreats" element={<HealthRetreatsPage />} />
              
              {/* Diagnostic Routes */}
              <Route path="diagnostics" element={<DiagnosticsOverview />} />
              <Route path="diagnostics/lifestyle-assessment" element={<LifestyleAssessmentPage />} />
              <Route path="diagnostics/advanced-blood-profile" element={<AdvancedBloodProfilePage />} />
              <Route path="diagnostics/hrv" element={<HRVPage />} />
              <Route path="diagnostics/hrv-nadi" element={<HRVNADIPage />} />
              <Route path="diagnostics/hrv-bioenergy" element={<HRVBioenergyPage />} />
              <Route path="diagnostics/pft" element={<PFTPage />} />
              <Route path="diagnostics/fitness-test" element={<FitnessTestPage />} />
              <Route path="diagnostics/ecg" element={<ECGPage />} />
              <Route path="diagnostics/pss" element={<PSSPage />} />
              <Route path="diagnostics/blood-age" element={<BloodAgePage />} />
              <Route path="diagnostics/qeeg" element={<QEEGPage />} />
              <Route path="diagnostics/mind-age" element={<MindAgePage />} />
              <Route path="diagnostics/phq9" element={<PHQ9Page />} />
              <Route path="diagnostics/vitals" element={<VitalsPage />} />
              <Route path="diagnostics/tumor-markers" element={<TumorMarkersPage />} />
              <Route path="diagnostics/inflammatory-markers" element={<InflammatoryMarkersPage />} />
              <Route path="diagnostics/telomere" element={<DNATelomerePage />} />
              <Route path="diagnostics/gut-microbiome-test" element={<GutMicrobiomeTestPage />} />
              <Route path="diagnostics/legacy-quotient" element={<LegacyQuotientPage />} />
              <Route path="diagnostics/hbeq" element={<HBEQPage />} />
              <Route path="diagnostics/life-purpose" element={<LifePurposeQuotientPage />} />
              <Route path="diagnostics/metabolic-assessment" element={<MetabolicAssessmentPage />} />

              {/* Diagnostic Package Routes */}
              <Route path="diagnostics/packages/life-code" element={<LifeCodePage />} />
              <Route path="diagnostics/packages/vital-code" element={<VitalCodePage />} />
              <Route path="diagnostics/packages/bio-code" element={<BioCodePage />} />
              <Route path="diagnostics/packages/neuro-code" element={<NeuroCodePage />} />
              <Route path="diagnostics/packages/longevity-code" element={<LongevityCodePage />} />
              <Route path="diagnostics/packages/eterna-code" element={<EternaCodePage />} />
              
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
