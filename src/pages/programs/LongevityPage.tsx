import { Clock, Shield, Brain, Heart, Zap, Star, Quote } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const LongevityPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/health-life-medical-exercise-concept.jpg)"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-500/80 to-gray-600/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shadow-2xl">
                <Clock className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="text-sm font-medium text-white/80 mb-4">PROGRAM</div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Unlock Your Healthspan: Advanced Longevity Services for a Vibrant Future
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Experience the paradigm shift from merely extending lifespan to optimizing healthspan – living longer, healthier, and with greater vitality through science-backed protocols.
            </p>
            <Button variant="secondary" size="xl" className="bg-white text-emerald-600 hover:bg-white/90">
              Schedule Your Personalized Longevity Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Four Core Advantages for Optimal Longevity
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive approach targets every aspect of healthy aging through precision medicine and holistic care.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-emerald-100 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-emerald-600 text-center">Early Disease Detection & Prevention</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-center">
                  <ul className="space-y-2 text-left">
                    <li>• Genetic screening for hereditary conditions</li>
                    <li>• Advanced imaging and biomarker analysis</li>
                    <li>• Regular monitoring and predictive assessments</li>
                    <li>• Preventive interventions before symptoms arise</li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-emerald-600 text-center">Optimization of Physical & Cognitive Health</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-center">
                  <ul className="space-y-2 text-left">
                    <li>• Customized exercise and movement protocols</li>
                    <li>• Cognitive enhancement and brain training</li>
                    <li>• Scientific supplementation programs</li>
                    <li>• Hormonal optimization and balance</li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-emerald-600 text-center">Holistic & Comprehensive Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-center">
                  <ul className="space-y-2 text-left">
                    <li>• Mental health support and emotional wellness</li>
                    <li>• Stress management and resilience building</li>
                    <li>• Lifestyle optimization coaching</li>
                    <li>• Integrative mind-body approaches</li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-emerald-600 text-center">Enhanced Quality of Life & Longevity</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-center">
                  <ul className="space-y-2 text-left">
                    <li>• Increased energy and vitality</li>
                    <li>• Reduced age-related disease risk</li>
                    <li>• Improved physical and mental resilience</li>
                    <li>• Extended healthspan and lifespan</li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Personalized, Integrated Approach
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Blending cutting-edge "tech-driven" diagnostics with "human-assisted" coaching and mentorship for optimal results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Tech-Driven Precision</h3>
                  <p className="text-muted-foreground">Advanced diagnostics, AI-powered analysis, and continuous monitoring provide deep insights into your biological age and health status.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Human-Assisted Care</h3>
                  <p className="text-muted-foreground">Expert coaches and practitioners guide your journey with personalized mentorship, ensuring sustainable lifestyle changes.</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-xl">
              <h3 className="text-xl font-bold text-emerald-600 mb-4">Comprehensive Assessment Includes:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Biological Age Testing & DNA Analysis</li>
                <li>• Advanced Biomarker Panels</li>
                <li>• Cognitive Function Assessment</li>
                <li>• Body Composition Analysis</li>
                <li>• Hormone Level Evaluation</li>
                <li>• Lifestyle & Environmental Factors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Longevity Journey Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Longevity Journey: Step-by-Step Process
            </h2>
            <p className="text-xl text-muted-foreground">
              A simple, structured approach to optimizing your healthspan
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Comprehensive Assessment", desc: "Detailed evaluation of your current health status, genetics, and lifestyle factors" },
              { step: "02", title: "Personalized Plan Development", desc: "Custom protocol designed specifically for your unique biological profile and goals" },
              { step: "03", title: "Implementation & Coaching", desc: "Guided execution with expert support and regular check-ins for optimal adherence" },
              { step: "04", title: "Ongoing Monitoring & Adjustment", desc: "Continuous tracking and plan refinement based on your progress and response" }
            ].map((phase, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-lg">{phase.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{phase.title}</h3>
                <p className="text-sm text-muted-foreground">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Success Stories from Our Longevity Program
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Sharma",
                age: "52",
                location: "Mumbai",
                quote: "My biological age dropped by 8 years in just 6 months! I feel more energetic than I did in my 30s.",
                result: "Biological age reduced from 58 to 50"
              },
              {
                name: "Dr. Priya Mehta",
                age: "45",
                location: "Delhi",
                quote: "The comprehensive approach helped me optimize my health completely. My cognitive function has improved dramatically.",
                result: "Improved cognitive scores by 40%"
              },
              {
                name: "Vikram Patel",
                age: "60",
                location: "Bangalore",
                quote: "After following the longevity protocol, my energy levels are through the roof and I've reversed years of aging.",
                result: "Increased vitality and reduced inflammation markers"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-emerald-100 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                      <Quote className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">Age {testimonial.age}, {testimonial.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div className="bg-emerald-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-emerald-600">Result: {testimonial.result}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-500 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Unlock Your Longevity Potential?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Begin your journey to optimal healthspan with our comprehensive longevity program.
          </p>
          <Button variant="secondary" size="xl" className="bg-white text-emerald-600 hover:bg-white/90">
            Schedule Your Personalized Longevity Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LongevityPage;