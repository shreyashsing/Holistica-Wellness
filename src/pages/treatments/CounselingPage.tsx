
import { MessageCircle } from "lucide-react";

const CounselingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/woman-with-hands-together-talking-with-counselor.jpg)"
          }}
        ></div>
  
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-healing">
              <MessageCircle className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Mental Health Counseling
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            A Path to Healing and Empowerment
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Supportive Journey to Wellness
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Mental health counseling offers a supportive and collaborative journey towards healing, growth, and empowerment. Grounded in empathy, understanding, and evidence-based techniques, counseling provides individuals with the tools and insights needed to navigate life's challenges and foster holistic well-being.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Mental health counseling offers a transformative journey towards healing, growth, and empowerment. By fostering self-awareness, resilience, and empowerment, counseling helps individuals thrive and live authentically.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src="/counsel.jpeg" 
                alt="Mental health counseling" 
                className="rounded-lg shadow-soft max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How Mental Health Counseling Works */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Mental Health Counseling Works
            </h2>
            <p className="text-xl text-muted-foreground">
              A comprehensive approach to mental wellness and emotional healing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Assessment and Evaluation</h3>
              <p className="text-muted-foreground">Counseling begins with an assessment to understand the client's concerns, history, and goals. This foundational step guides the therapeutic process and ensures personalized care.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Establishing Therapeutic Alliance</h3>
              <p className="text-muted-foreground">Building a trusting and non-judgmental relationship is crucial for effective counseling. The counselor creates a safe space for clients to explore their thoughts, feelings, and experiences openly.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Exploration and Insight</h3>
              <p className="text-muted-foreground">Through dialogue and exploration, clients gain insight into their emotions, behaviors, and patterns. Understanding the root causes of distress fosters self-awareness and facilitates positive change.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Identifying Goals and Strategies</h3>
              <p className="text-muted-foreground">Collaboratively, the counselor and client set goals and develop strategies to address challenges. Evidence-based techniques such as cognitive-behavioral therapy (CBT) and mindfulness are tailored to meet individual needs.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Skill Building and Coping Strategies</h3>
              <p className="text-muted-foreground">Clients learn practical skills to manage symptoms and cope with stress. From relaxation techniques to communication strategies, counseling equips individuals with tools for resilience and empowerment.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Processing and Healing</h3>
              <p className="text-muted-foreground">Counseling provides a supportive environment for emotional processing and healing. Clients explore past traumas, release emotional pain, and cultivate self-compassion on their journey towards healing.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Behavioral Change</h3>
              <p className="text-muted-foreground">Clients work towards modifying negative thought patterns and behaviors that contribute to distress. By challenging unhelpful beliefs and practicing new behaviors, individuals empower themselves to make positive changes.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="text-xl font-semibold text-healing mb-4">Empowerment and Self-Empowerment</h3>
              <p className="text-muted-foreground">Ultimately, counseling empowers clients to take control of their mental health and well-being. Through increased self-awareness and confidence, individuals make empowered choices aligned with their values and goals.</p>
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
                  "Emotional Support",
                  "Improved Coping Skills",
                  "Reduced Symptoms",
                  "Stress Reduction",
                  "Better Overall Well-Being"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <MessageCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Recommended For</h2>
              <ul className="space-y-3">
                {[
                  "Trauma and PTSD",
                  "Anxiety and Stress Management",
                  "Parenting Challenges",
                  "Substance Use and Addiction",
                  "Workplace Stress and Burnout"
                ].map((condition, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <MessageCircle className="h-5 w-5 text-healing mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Take the first step towards emotional wellness and personal empowerment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-white text-teal-600 hover:bg-white/90 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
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

export default CounselingPage;
