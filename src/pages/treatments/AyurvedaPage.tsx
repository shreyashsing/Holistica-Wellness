
import { Flower2 } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";

const AyurvedaPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-healing/80 to-earth/80"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Flower2 className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Modern Ayurveda
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Holistic Healing for Mind, Body, and Spirit
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ancient Wisdom for Modern Healing
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Ayurveda, an ancient healing system originating from India, is more than just a medical practice; it is a way of life that promotes balance and harmony within the individual. At its core, Ayurveda recognizes three fundamental energies, or doshas - Vata, Pitta, and Kapha - that govern our physiological and psychological functions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Through personalized assessments, dietary recommendations, herbal remedies, detoxification therapies, and mind-body practices, Ayurveda aims to restore balance to these doshas, thereby enhancing overall health and vitality.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src="/man-lifestyle-background-relax-grass-carefree.jpg" 
                alt="Ayurveda healing" 
                className="rounded-lg shadow-soft max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How Ayurveda Works */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Ayurveda Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Understanding the principles and practices of Ayurvedic healing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Understanding Doshas</h3>
              <p className="text-muted-foreground mb-4">Ayurveda recognizes three fundamental energies: Vata, Pitta, and Kapha.</p>
              <p className="text-muted-foreground">Each person's unique combination of doshas influences their constitution, temperament, and health.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Balancing Doshas</h3>
              <p className="text-muted-foreground mb-4">Ayurveda restores doshic balance through personalized lifestyle modifications, dietary recommendations, herbal remedies, detoxification therapies, and mind-body practices.</p>
              <p className="text-muted-foreground">Treatment approaches are tailored to meet individual needs.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Assessment of Prakriti</h3>
              <p className="text-muted-foreground mb-4">Ayurvedic practitioners evaluate physical characteristics, mental attributes, lifestyle, and health history to determine an individual's prakriti.</p>
              <p className="text-muted-foreground">This assessment helps identify the individual's doshic constitution and any existing imbalances.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Dietary Recommendations</h3>
              <p className="text-muted-foreground mb-4">Ayurveda emphasizes the importance of diet in health maintenance and disease prevention.</p>
              <p className="text-muted-foreground">Dietary suggestions consider one's doshic constitution and focus on fresh, organic, locally sourced whole foods to balance the doshas.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Herbal Remedies</h3>
              <p className="text-muted-foreground mb-4">Ayurveda utilizes medicinal herbs and botanicals to address imbalances based on their specific properties and effects on the doshas.</p>
              <p className="text-muted-foreground">Herbal remedies may include teas, powders, tinctures, or oils tailored to individual health concerns.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Detoxification Therapies</h3>
              <p className="text-muted-foreground mb-4">Ayurveda employs detoxification therapies, known as Panchakarma, to eliminate toxins (ama) and restore optimal function.</p>
              <p className="text-muted-foreground">Therapies may involve oil massage, herbal steam therapy, therapeutic vomiting, purgation, or nasal cleansing.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Mind-Body Practices</h3>
              <p className="text-muted-foreground mb-4">Ayurveda recognizes the connection between the body and mind.</p>
              <p className="text-muted-foreground">Practices like yoga, meditation, pranayama, and mindfulness promote holistic well-being, enhancing mental clarity, emotional balance, and spiritual awareness.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Prevention and Maintenance</h3>
              <p className="text-muted-foreground mb-4">Ayurveda emphasizes preventive healthcare and daily self-care practices.</p>
              <p className="text-muted-foreground">Daily routines and seasonal regimens align with the body's natural rhythms to promote balance, resilience, and longevity.</p>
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
              <p className="text-lg text-muted-foreground mb-6">
                Ayurveda treats body, mind, and spirit as interconnected entities. It emphasizes balance in all aspects of life, including diet, exercise, sleep, and emotional well-being.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Recommended For</h2>
              <ul className="space-y-3">
                {[
                  "Disease reversal or management of Chronic diseases",
                  "Digestive Disorders",
                  "Stress & Anxiety",
                  "Chronic Pain Management",
                  "Hormonal Imbalances",
                  "Skin Disorders",
                  "Detoxification",
                  "Immune Support",
                  "Sleep Disorders",
                  "Weight Management"
                ].map((condition, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Flower2 className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Ayurvedic Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Experience personalized care that addresses your unique constitution and health needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-white text-healing hover:bg-white/90 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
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

export default AyurvedaPage;
