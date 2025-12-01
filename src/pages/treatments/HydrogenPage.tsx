
import { Atom } from "lucide-react";

const HydrogenPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/woman-getting-skin-treatment-spa.jpg)"
          }}
        ></div>
    
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Atom className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Hydrogen Therapy
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Harnessing the Power of Antioxidants
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Revolutionary Antioxidant Therapy
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Hydrogen therapy offers a revolutionary approach to health and wellness by leveraging the antioxidant properties of molecular hydrogen. Acting as a potent scavenger of harmful free radicals, hydrogen therapy works to neutralize oxidative stress and inflammation throughout the body, thereby supporting cellular health and overall well-being.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hydrogen therapy offers a holistic approach to health maintenance and disease prevention, addressing a wide range of conditions by targeting oxidative stress and inflammation at the cellular level.
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* How Hydrogen Therapy Works */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Hydrogen Therapy Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Understanding the mechanisms of molecular hydrogen therapy
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Antioxidant Power</h3>
              <p className="text-muted-foreground">Molecular hydrogen acts as a powerful antioxidant, selectively neutralizing free radicals that contribute to oxidative stress and cellular damage.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Cellular Health</h3>
              <p className="text-muted-foreground">By regulating gene expression and enhancing mitochondrial function, hydrogen therapy supports cellular health and vitality.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Inflammation Reduction</h3>
              <p className="text-muted-foreground">Hydrogen therapy reduces inflammation and oxidative stress, promoting a balanced inflammatory response and supporting tissue health.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Neuroprotective Benefits</h3>
              <p className="text-muted-foreground">Crossing the blood-brain barrier, hydrogen therapy provides neuroprotective benefits by shielding neurons from oxidative damage and promoting cognitive function.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Gut Health</h3>
              <p className="text-muted-foreground">Hydrogen therapy modulates the gut microbiota and reduces inflammation, supporting digestive health and overall gut function.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Cardiovascular Support</h3>
              <p className="text-muted-foreground">By improving vascular health, hydrogen therapy helps protect against cardiovascular diseases and promotes heart health.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits and Recommendations */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Benefits</h2>
              <ul className="space-y-3">
                {[
                  "Antioxidant Properties",
                  "Anti-inflammatory Effects",
                  "Neuroprotective Benefits",
                  "Cardiovascular Support",
                  "Gut Health",
                  "Exercise Performance and Recovery",
                  "Skin Health",
                  "General Wellness"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Atom className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Recommended For</h2>
              <ul className="space-y-3">
                {[
                  "Oxidative Stress-related Conditions",
                  "Cardiovascular Health",
                  "Neurological Disorders",
                  "Gastrointestinal Disorders",
                  "Sports Performance and Recovery",
                  "Skin Health"
                ].map((condition, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Atom className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience Hydrogen Therapy?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Discover the revolutionary benefits of molecular hydrogen for your health and wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-white text-cyan-600 hover:bg-white/90 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Book Consultation
              </button>
            </a>
            {/* <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
              Learn More
            </button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HydrogenPage;
