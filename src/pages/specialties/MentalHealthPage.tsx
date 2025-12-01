
import { Brain, CheckCircle, Users, Target, Zap, Heart, TrendingUp, Award, Activity, Shield, Smile } from "lucide-react";
import PageTemplate from "@/components/PageTemplate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const MentalHealthPage = () => {
  return (
    <div className="min-h-screen">
      <PageTemplate
        category="Specialty"
        title="Anxiety, Depression & Mental Health"
        subtitle="Biopsychosocial-spiritual healing model integrating modern therapy and ancient wisdom"
        overview="Heal emotional wounds and restore mental well-being with a biopsychosocial-spiritual model integrating brain mapping, talk therapy, somatic work, and energy healing."
        approach={[
          "qEEG + Emotional Resilience Diagnostics",
          "CBT + Energy Psychology + Subconscious Work",
          "Nervous System Toning (Vagal Therapy, Grounding)",
          "Nature Exposure, Art Therapy, Group Work"
        ]}
        conditions={[
          "Generalized Anxiety Disorder (GAD), Panic Attacks, Depression",
          "Burnout, Emotional Trauma",
          "Adjustment Disorders"
        ]}
        icon={<Brain className="h-12 w-12 text-white" />}
        gradientClass="bg-gradient-to-br from-purple-400 to-pink-500"
        backgroundImage="/closeup-faceless-upset-woman-has-600nw-2531849275.webp"
      />

      {/* Success Results Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-purple-600 text-white mb-4">Clinically Proven</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              INTEGRATIVE MENTAL HEALTH PROGRAM
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              A comprehensive program designed to naturally restore mental well-being and emotional balance. 
              Our integrative approach addresses psychological, spiritual, and neurological aspects of mental health.
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=800&q=80" 
                alt="Mental wellness" 
                className="rounded-lg shadow-healing max-w-2xl w-full"
              />
            </div>
            <div className="bg-purple-600 text-white px-6 py-3 rounded-full inline-block mb-4">
              <span className="text-2xl font-bold">Our Success Ratio is 92.3%</span>
            </div>
            <p className="text-lg font-semibold text-purple-600">[Leading Results in Mental Health Care]</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              TRANSFORMING MENTAL HEALTH THROUGH INTEGRATED CARE
            </h2>
            <p className="text-lg text-muted-foreground mb-8">Based on 4 month outcome of clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">85%</div>
                <div className="text-lg font-semibold text-foreground">ANXIETY REDUCTION</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">80%</div>
                <div className="text-lg font-semibold text-foreground">DEPRESSION RELIEF</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">90%</div>
                <div className="text-lg font-semibold text-foreground">EMOTIONAL STABILITY</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-purple-600 mb-2">75%</div>
                <div className="text-lg font-semibold text-foreground">STRESS RESILIENCE</div>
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
                    "Persistent anxiety and worry",
                    "Depressive episodes",
                    "Panic attacks",
                    "Emotional numbness",
                    "Sleep disturbances",
                    "Difficulty concentrating",
                    "Social withdrawal",
                    "Loss of interest in activities",
                    "Physical symptoms (headaches, fatigue)"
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
                  Mental health issues develop from multiple interconnected factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Neurochemical imbalances",
                    "Genetic predisposition",
                    "Traumatic experiences",
                    "Chronic stress",
                    "Social isolation",
                    "Lifestyle factors",
                    "Environmental triggers",
                    "Spiritual disconnection"
                  ].map((cause, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{cause}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  Our program addresses these root causes through comprehensive mental health care.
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
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl text-purple-600">HEALTH FIRST</CardTitle>
                <CardDescription>360-Degree Mental Health Assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Our comprehensive mental health diagnostic tool evaluates neurological patterns, emotional states, 
                  and spiritual well-being to identify root causes for personalized treatment plans.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft border-purple-200 hover:shadow-healing transition-all duration-300">
              <CardHeader className="text-center p-0 mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl text-purple-600">Integration of Multiple Systems</CardTitle>
                <CardDescription>Holistic Mental Health Approach</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground text-center">
                  Combines Evidence-based psychology, Energy psychology, Somatic therapies, 
                  Spiritual practices, and Neurological interventions for comprehensive mental wellness.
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
                  Specialized approach focusing on psychological root causes rather than symptoms, 
                  achieving the highest success rates in mental health restoration and emotional healing.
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
                  alt="Mental health assessment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-purple-600">AWARENESS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our mental health-focused approach begins with comprehensive psychological awareness using 
                  HEALTH FIRST diagnostic tool including qEEG brain mapping. We identify thought patterns, 
                  emotional triggers, and neurological imbalances.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/analysis.jpg" 
                  alt="Mental health analysis" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-purple-600">ANALYSIS</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  Our mental health specialists analyze brain patterns, emotional responses, 
                  and behavioral patterns to understand your unique psychological profile 
                  and develop targeted therapeutic strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-soft">
              <CardHeader className="text-center p-0 mb-6">
                <img 
                  src="/action.jpg" 
                  alt="Mental health treatment" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-2xl text-purple-600">ACTION</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">
                  We develop PERSONALIZED TREATMENT PLANS integrating psychotherapy, 
                  energy psychology, somatic work, and spiritual practices 
                  for sustainable mental health restoration and emotional well-being.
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
              Our treatments are fully customized for mental health, addressing psychological issues through integrated healing approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "COGNITIVE BEHAVIORAL THERAPY",
                description: "Evidence-based psychotherapy to identify and change negative thought patterns and behaviors.",
                image: "/cognitive.jpg"
              },
              {
                title: "ENERGY PSYCHOLOGY",
                description: "Innovative approaches combining traditional psychology with energy healing techniques.",
                image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "QEEG BRAIN MAPPING",
                description: "Advanced neurological assessment to understand brain patterns and optimize treatment.",
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "SOMATIC THERAPY",
                description: "Body-based approaches to release trauma and restore nervous system regulation.",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "ART & NATURE THERAPY",
                description: "Creative and nature-based interventions to promote healing and self-expression.",
                image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "GROUP THERAPY",
                description: "Supportive group sessions for shared healing and community building.",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80"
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
                    "Family history of mental illness",
                    "Chronic stress and trauma",
                    "Social isolation",
                    "Substance abuse",
                    "Chronic medical conditions",
                    "Major life changes",
                    "Neurochemical imbalances",
                    "Poor sleep patterns"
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
                <CardTitle className="text-2xl text-purple-600">PARAMETERS OF MENTAL HEALTH RECOVERY</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3">
                  {[
                    "Reduced anxiety and depression",
                    "Improved emotional regulation",
                    "Enhanced stress resilience",
                    "Better sleep quality",
                    "Increased self-awareness",
                    "Stronger relationships",
                    "Improved daily functioning",
                    "Overall mental wellness"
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
              Anyone seeking to <span className="font-semibold text-purple-600">Overcome Mental Health Challenges</span>, 
              <span className="font-semibold text-purple-600"> Heal Emotional Wounds</span>, and 
              <span className="font-semibold text-purple-600"> Achieve Psychological Wellness</span> is encouraged to attend.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're dealing with anxiety, depression, trauma, or seeking personal growth, 
              our program offers transformative solutions for lasting mental health.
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

export default MentalHealthPage;
