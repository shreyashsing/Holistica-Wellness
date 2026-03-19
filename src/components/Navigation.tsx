import { useState } from "react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const treatmentOptions = [
    { name: "Ayurveda", href: "/treatments/ayurveda" },
    { name: "Nutrition Counseling", href: "/treatments/nutrition-counseling" },
    { name: "Yoga Therapy", href: "/treatments/yoga-therapy" },
    { name: "Meditation", href: "/treatments/meditation" },
    { name: "Detoxification", href: "/treatments/detoxification" },
    { name: "Physical Therapy", href: "/treatments/physical-therapy" },
    { name: "Counseling", href: "/treatments/counseling" },
    { name: "Stress Management", href: "/treatments/stress-management" },
    { name: "Hydrogen Therapy", href: "/treatments/hydrogen" }
  ];

  const specialtyOptions = [
    { name: "Diabetes", href: "/specialties/diabetes" },
    { name: "Hypertension", href: "/specialties/hypertension" },
    { name: "Thyroid Disorders", href: "/specialties/thyroid" },
    { name: "PCOD/PCOS", href: "/specialties/pcod" },
    { name: "Obesity", href: "/specialties/obesity" },
    { name: "Digestive Disorders", href: "/specialties/digestive-disorders" },
    { name: "Mental Health", href: "/specialties/mental-health" },
    { name: "Autoimmune Conditions", href: "/specialties/autoimmune-conditions" },
    { name: "Arthritis", href: "/specialties/arthritis" },
    { name: "Chronic Pain", href: "/specialties/chronic-pain" },
    { name: "Asthma", href: "/specialties/asthma" },
    { name: "Insomnia", href: "/specialties/insomnia" },
    { name: "Migraine", href: "/specialties/migraine" }
  ];

  const programOptions = [
    { name: "Longevity Program", href: "/programs/longevity" },
    { name: "Onco Care", href: "/programs/onco-care" },
    { name: "Health Retreats", href: "/programs/health-retreats" }
  ];

  const diagnosticOptions = [
    {
      category: "Lifestyle & Wellness",
      tests: [
        { name: "Lifestyle Assessment", href: "/diagnostics/lifestyle-assessment" },
        { name: "Vitals Monitoring", href: "/diagnostics/vitals" },
        { name: "Legacy Quotient", href: "/diagnostics/legacy-quotient" },
        { name: "Life Purpose Quotient", href: "/diagnostics/life-purpose" }
      ]
    },
    {
      category: "Advanced Blood & Biomarkers",
      tests: [
        { name: "Advanced Blood Profile", href: "/diagnostics/advanced-blood-profile" },
        { name: "Blood Age Testing", href: "/diagnostics/blood-age" },
        { name: "Tumor Markers", href: "/diagnostics/tumor-markers" },
        { name: "Inflammatory Markers", href: "/diagnostics/inflammatory-markers" },
        { name: "HBEQ Metabolic Rate", href: "/diagnostics/hbeq" }
      ]
    },
    {
      category: "Heart & Autonomic Function",
      tests: [
        { name: "Heart Rate Variability (HRV)", href: "/diagnostics/hrv" },
        { name: "HRV-NADI Analysis", href: "/diagnostics/hrv-nadi" },
        { name: "HRV Bioenergy", href: "/diagnostics/hrv-bioenergy" },
        { name: "ECG (Electrocardiogram)", href: "/diagnostics/ecg" }
      ]
    },
    {
      category: "Brain & Cognitive Assessment",
      tests: [
        { name: "QEEG Brain Mapping", href: "/diagnostics/qeeg" },
        { name: "Mind Age Assessment", href: "/diagnostics/mind-age" },
        { name: "PHQ-9 Depression Scale", href: "/diagnostics/phq9" },
        { name: "Perceived Stress Scale (PSS)", href: "/diagnostics/pss" },
        { name: "EAT", href: "/diagnostics/phq9" },
        { name: "PSS", href: "/diagnostics/phq9" },
        { name: "SIRS", href: "/diagnostics/phq9" },
        { name: "Psychoeducational Wellbeing", href: "/diagnostics/phq9" }
      ]
    },
    {
      category: "Physical & Cellular Health",
      tests: [
        { name: "Pulmonary Function Test", href: "/diagnostics/pft" },
        { name: "Fitness Test (8 Parameter)", href: "/diagnostics/fitness-test" },
        { name: "DNA Telomere Assay", href: "/diagnostics/telomere" },
        { name: "Gut Microbiome Test", href: "/diagnostics/gut-microbiome-test" }
      ]
    },
    {
      category: "HealthCode Packages",
      tests: [
        { name: "LifeCode", href: "/diagnostics/packages/life-code" },
        { name: "VitalCode", href: "/diagnostics/packages/vital-code" },
        { name: "BioCode", href: "/diagnostics/packages/bio-code" },
        { name: "NeuroCode", href: "/diagnostics/packages/neuro-code" },
        { name: "LongevityCode", href: "/diagnostics/packages/longevity-code" },
        { name: "EternaCode", href: "/diagnostics/packages/eterna-code" }
      ]
    }
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-start items-center h-16">
          <Link to="/" className="flex items-center space-x-2 mr-auto">
            <img 
              src="/Holistica New Logo.png" 
              alt="Holistica World Logo" 
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-healing transition-colors">
              Home
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-healing transition-colors">
                <span>Treatments</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {treatmentOptions.map((option) => (
                  <DropdownMenuItem key={option.href} asChild>
                    <Link to={option.href} className="w-full">
                      {option.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-healing transition-colors">
                <span>Specialties</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {specialtyOptions.map((option) => (
                  <DropdownMenuItem key={option.href} asChild>
                    <Link to={option.href} className="w-full">
                      {option.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-healing transition-colors">
                <span>Programs</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {programOptions.map((option) => (
                  <DropdownMenuItem key={option.href} asChild>
                    <Link to={option.href} className="w-full">
                      {option.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-healing transition-colors">
                <span>Diagnostics</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80 max-h-96 overflow-y-auto">
                <DropdownMenuItem asChild>
                  <Link to="/diagnostics" className="w-full font-semibold text-healing">
                    All Diagnostics Overview
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {diagnosticOptions.map((category) => (
                  <div key={category.category}>
                    <DropdownMenuLabel className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                      {category.category}
                    </DropdownMenuLabel>
                    {category.tests.map((test) => (
                      <DropdownMenuItem key={test.href} asChild>
                        <Link to={test.href} className="w-full pl-4 text-sm">
                          {test.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/about" className="text-foreground hover:text-healing transition-colors">
              About
            </Link>
            
            <Link to="/patient-stories" className="text-foreground hover:text-healing transition-colors">
              Patient Stories
            </Link>
            
            <Button asChild variant="default" className="bg-healing hover:bg-healing-dark">
              <Link to="/#contact">Book Consultation</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link 
                to="/" 
                className="block px-3 py-2 text-foreground hover:text-healing transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 text-foreground hover:text-healing transition-colors">
                  <span>Treatments</span>
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-6 space-y-1">
                  {treatmentOptions.map((option) => (
                    <Link 
                      key={option.href}
                      to={option.href} 
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-healing transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {option.name}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 text-foreground hover:text-healing transition-colors">
                  <span>Specialties</span>
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-6 space-y-1">
                  {specialtyOptions.map((option) => (
                    <Link 
                      key={option.href}
                      to={option.href} 
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-healing transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {option.name}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 text-foreground hover:text-healing transition-colors">
                  <span>Programs</span>
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-6 space-y-1">
                  {programOptions.map((option) => (
                    <Link 
                      key={option.href}
                      to={option.href} 
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-healing transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {option.name}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 text-foreground hover:text-healing transition-colors">
                  <span>Diagnostics</span>
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-6 space-y-1">
                  <Link 
                    to="/diagnostics" 
                    className="block px-3 py-2 text-sm font-semibold text-healing"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    All Diagnostics Overview
                  </Link>
                  {diagnosticOptions.map((category) => (
                    <div key={category.category}>
                      <div className="px-3 py-1 text-xs font-bold text-muted-foreground uppercase tracking-wide">
                        {category.category}
                      </div>
                      {category.tests.map((test) => (
                        <Link 
                          key={test.href}
                          to={test.href} 
                          className="block px-6 py-1 text-sm text-muted-foreground hover:text-healing transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {test.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              <Link 
                to="/about" 
                className="block px-3 py-2 text-foreground hover:text-healing transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              
              <Link 
                to="/patient-stories" 
                className="block px-3 py-2 text-foreground hover:text-healing transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Patient Stories
              </Link>
              
              <Link 
                to="/#contact" 
                className="block px-3 py-2 text-healing font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
