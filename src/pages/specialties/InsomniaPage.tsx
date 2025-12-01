
import { Moon, CheckCircle, Users, Target, Zap, Award, TrendingUp, Brain, Shield, Clock } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const InsomniaPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Insomnia & Sleep Disorders"
        subtitle="Neuroscience-rooted protocols to restore circadian rhythm and heal sleep"
        overview="Reclaim restorative sleep with neuroscience-rooted protocols that restore circadian rhythm, reduce hypervigilance, and heal subconscious stress responses. Our integrative approach targets both the mind and body for deep, lasting sleep."
        approach={[
          "qEEG + Brainwave Pattern Mapping",
          "Melatonin & Cortisol Curve Testing",
          "Herbal Adaptogens (Ashwagandha, Brahmi)",
          "Sound Healing, EMDR, Sleep Hygiene Coaching"
        ]}
        conditions={[
          "Sleep Onset Insomnia",
          "Circadian Rhythm Disorders",
          "Stress-Related Sleep Disturbances"
        ]}
        icon={<Moon className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-purple-500 to-indigo-600"
        backgroundImage="/insomnia.jpg"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-purple-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE SLEEP RESTORATION PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally restore healthy sleep patterns and circadian rhythm. 
              Our neuroscience-based approach targets root causes of insomnia for sustainable sleep wellness.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="/sleep.jpg" 
                alt="Sleep restoration" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-purple-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 91.8%</span>
            </div>
            <p className="text-lg font-semibold text-purple-600">[Leading Results in Sleep Medicine]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING SLEEP HEALTH THROUGH INSOMNIA REVERSAL
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 3 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">&lt;15min</div>
                <div className="text-lg font-semibold text-foreground">SLEEP ONSET TIME</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">7-8hrs</div>
                <div className="text-lg font-semibold text-foreground">TOTAL SLEEP TIME</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">90%</div>
                <div className="text-lg font-semibold text-foreground">SLEEP EFFICIENCY</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">85%</div>
                <div className="text-lg font-semibold text-foreground">MEDICATION FREE</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Symptoms & Causes Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-purple-600 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  SYMPTOMS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Difficulty falling asleep",
                    "Frequent night wakings",
                    "Early morning awakening",
                    "Non-restorative sleep",
                    "Daytime fatigue",
                    "Mood irritability",
                    "Concentration problems",
                    "Anxiety about sleep",
                    "Physical tension"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-purple-600 flex items-center">
                  <Target className="h-6 w-6 mr-2" />
                  CAUSES
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground mb-4">
                  Insomnia develops from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Chronic stress and anxiety",
                    "Circadian rhythm disruption",
                    "Hypervigilant nervous system",
                    "Poor sleep hygiene",
                    "Blue light exposure",
                    "Hormonal imbalances"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through neuroscience-based interventions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Our Program Has Highest Success Ratio */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why our program has the highest success ratio?
            </h2>
            <p className="text-xl text-muted-foreground">
              Our program stands out due to three unique selling points (USPs):
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8 shadow-soft border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl text-purple-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Sleep Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive sleep diagnostic tool evaluates brainwave patterns, 
                  hormone levels, and sleep architecture to identify root causes of insomnia.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl text-purple-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Sleep Medicine Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Neuroscience, Ayurveda, Sleep hygiene, Sound healing, 
                  and Mindfulness practices for comprehensive sleep restoration.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl text-purple-600">3As Analysis</CardTitle>
                <CardDescription>Awareness, Analysis, Action</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Specialized approach focusing on sleep root causes rather than symptoms, 
                  achieving the highest success rates in sleep medicine.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              OUR APPROACH - AWARENESS, ANALYSIS, ACTION
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/awareness.jpg" 
                  alt="Sleep assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-purple-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our sleep-focused approach begins with comprehensive sleep awareness using 
                  HEALTH FIRST diagnostic tool. We identify sleep patterns, circadian disruptions, 
                  and nervous system imbalances affecting your rest.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Sleep analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-purple-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our sleep specialists analyze brainwave patterns, hormone rhythms, 
                  and sleep architecture to understand your unique insomnia profile 
                  and develop targeted treatment strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Sleep treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-purple-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating sleep therapies, 
                  neurofeedback, herbal adaptogens, and behavioral interventions 
                  for sustainable sleep restoration.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Treatments We Provide */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TREATMENTS WE PROVIDE
            </h2>
            <p className="text-lg text-muted-foreground">
              Our treatments are fully customized for sleep health, addressing insomnia through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "NEUROFEEDBACK",
                description: "Brain training to regulate sleep-wake cycles and calm hypervigilant nervous system patterns.",
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "SOUND HEALING",
                description: "Therapeutic sound frequencies to entrain brainwaves and promote deep, restorative sleep.",
                image: "/sound.jpg"
              },
              {
                title: "HERBAL ADAPTOGENS",
                description: "Natural herbs like Ashwagandha and Brahmi to regulate cortisol and promote healthy sleep cycles.",
                image: "/healthy-natural-adaptogen-herbs-spices-600nw-2490079389.webp"
              },
              {
                title: "SLEEP HYGIENE COACHING",
                description: "Comprehensive sleep environment optimization and behavioral pattern modification.",
                image: "/fix-sleep.jpeg"
              },
              {
                title: "MEDITATION THERAPY",
                description: "Mindfulness and relaxation techniques to calm the mind and prepare for restful sleep.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "CIRCADIAN RESTORATION",
                description: "Light therapy and chronobiology interventions to reset natural sleep-wake rhythms.",
                image: "/circadian.jpeg"
              }
            ].map((treatment, index) => (
              <Card key={index} className="overflow-hidden shadow-soft border-purple-200 hover:shadow-healing transition-all duration-300">
                <img 
                  src={treatment.image} 
                  alt={treatment.title} 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-purple-600 mb-3">{treatment.title}</h3>
                  <p className="text-muted-foreground">{treatment.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Factors & Parameters */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-purple-600">RISK FACTORS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Chronic stress and anxiety",
                    "Irregular sleep schedule",
                    "Excessive screen time",
                    "Caffeine and alcohol consumption",
                    "Shift work",
                    "Medical conditions",
                    "Medications",
                    "Environmental factors"
                  ].map((factor, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <TrendingUp className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl text-purple-600">PARAMETERS OF SLEEP RESTORATION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Fast sleep onset (&lt;15 minutes)",
                    "Consolidated sleep (7-8 hours)",
                    "Reduced night wakings",
                    "Improved sleep efficiency",
                    "Restored circadian rhythm",
                    "Enhanced sleep quality",
                    "Daytime alertness",
                    "Overall sleep wellness"
                  ].map((parameter, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{parameter}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            WHO SHOULD ATTEND
          </h2>
          <div className="bg-purple-50 p-8 rounded-lg mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              Anyone seeking to <span className="font-semibold text-purple-600">Restore Natural Sleep</span>, 
              <span className="font-semibold text-purple-600"> Improve Sleep Quality</span>, and 
              <span className="font-semibold text-purple-600"> Embrace Healthy Sleep Patterns</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're dealing with acute insomnia or chronic sleep issues, 
              our program offers transformative solutions for lasting sleep wellness.
            </p>
          </div>
          <a
            href="https://calendly.com/drdharmeshshah/consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="healing" size="xl" className="text-lg px-8 py-4 bg-purple-600 hover:bg-purple-700">
              Book your First Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default InsomniaPage;
