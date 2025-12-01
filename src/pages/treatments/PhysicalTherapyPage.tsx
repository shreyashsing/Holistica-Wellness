
import { Move } from "lucide-react";

const PhysicalTherapyPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/medium-shot-man-helping-patient-physiotherapy.jpg')"
          }}
        ></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <Move className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Physiotherapy
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Restoring Function Through Comprehensive Care
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Evidence-Based Physical Rehabilitation
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Physiotherapy is a dynamic healthcare discipline aimed at optimizing physical function and promoting overall well-being. Grounded in evidence-based practices, physiotherapy employs a range of techniques tailored to each patient's unique needs, facilitating recovery from injury, managing chronic conditions, and enhancing quality of life.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Physiotherapy offers a holistic approach to wellness, emphasizing patient-centered care and functional improvement across a spectrum of conditions.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src="/physio.jpg" 
                alt="Physiotherapy treatment" 
                className="rounded-lg shadow-soft max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How Physiotherapy Works */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Physiotherapy Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive approach to physical rehabilitation and wellness
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Assessment and Evaluation</h3>
              <p className="text-muted-foreground">Physiotherapists conduct thorough assessments to understand patients' medical history, symptoms, and physical abilities, guiding personalized treatment plans.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Treatment Planning</h3>
              <p className="text-muted-foreground">Individualized treatment plans are crafted based on assessment findings, incorporating therapeutic exercises, manual therapy, modalities, and patient education to address specific needs and goals.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Therapeutic Exercises</h3>
              <p className="text-muted-foreground">Exercises targeting strength, flexibility, balance, and coordination play a central role in physiotherapy, empowering patients to regain function and mobility.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Manual Therapy Techniques</h3>
              <p className="text-muted-foreground">Hands-on techniques like massage, joint mobilization, and soft tissue manipulation help alleviate pain, improve mobility, and restore tissue function.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Modalities</h3>
              <p className="text-muted-foreground">Various modalities such as heat therapy, ultrasound, and electrical stimulation complement treatment, aiding pain relief, reducing inflammation, and promoting tissue healing.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Education and Self-Management</h3>
              <p className="text-muted-foreground">Patients are educated about their condition, treatment plan, and techniques for symptom management and prevention, empowering them to take an active role in their recovery.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Progress Monitoring and Adjustment</h3>
              <p className="text-muted-foreground">Physiotherapists monitor progress and adjust treatment plans as needed, ensuring effectiveness and adaptability to evolving patient needs.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Functional Restoration</h3>
              <p className="text-muted-foreground">The ultimate goal of physiotherapy is to restore optimal physical function and mobility, enabling patients to engage fully in daily activities, work, and recreation, thus improving quality of life.</p>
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
                  "Pain Management",
                  "Improved Mobility and Function",
                  "Injury Prevention",
                  "Enhanced Recovery after Surgery",
                  "Management of Chronic Conditions",
                  "Respiratory Rehabilitation",
                  "Neurological Rehabilitation"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Move className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Recommended For</h2>
              <ul className="space-y-3">
                {[
                  "Musculoskeletal Injuries",
                  "Post-Surgical Rehabilitation",
                  "Chronic Pain Management",
                  "Sports Injuries",
                  "Neurological Conditions",
                  "Orthopedic Conditions",
                  "Respiratory Conditions",
                  "Cardiovascular Rehabilitation"
                ].map((condition, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Move className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Restore Your Physical Function?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Experience personalized physiotherapy care to enhance your mobility and quality of life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-white text-blue-600 hover:bg-white/90 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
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

export default PhysicalTherapyPage;
