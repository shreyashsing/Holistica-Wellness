
import { Star, Quote, Heart, TrendingUp, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PatientStoriesPage = () => {
  const featuredStories = [
    {
      id: 1,
      name: "Priya Sharma",
      age: 45,
      condition: "Type 2 Diabetes Reversal",
      duration: "6 months",
      rating: 5,
      story: "After 8 years of managing diabetes with medications, I discovered this integrative approach. Through personalized Ayurvedic treatments, nutritional counseling, and lifestyle modifications, my HbA1c dropped from 9.2% to 6.1%. I've lost 18kg and feel more energetic than ever. The doctors here don't just treat symptoms—they address root causes.",
      results: ["HbA1c: 9.2% → 6.1%", "Weight loss: 18kg", "Medication reduced by 60%", "Energy levels significantly improved"],
      location: "Mumbai, Maharashtra"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      age: 52,
      condition: "Hypertension & Chronic Stress",
      duration: "4 months",
      rating: 5,
      story: "High-pressure corporate life led to severe hypertension requiring multiple medications. The stress management program, meditation techniques, and herbal treatments here have been transformative. My blood pressure is now normal with minimal medication, and I've learned to manage stress effectively.",
      results: ["BP: 180/110 → 125/80", "Medications reduced by 75%", "Stress levels normalized", "Better sleep quality"],
      location: "Delhi, NCR"
    },
    {
      id: 3,
      name: "Meera Patel",
      age: 28,
      condition: "PCOD & Fertility Issues",
      duration: "8 months",
      rating: 5,
      story: "Struggling with PCOD for years affected my chances of conception. The holistic fertility program here, combining nutrition therapy, herbal treatments, and lifestyle changes, regulated my cycles naturally. I'm now pregnant and couldn't be happier!",
      results: ["Regular menstrual cycles", "Hormone levels normalized", "15kg weight loss", "Successfully conceived"],
      location: "Ahmedabad, Gujarat"
    },
    {
      id: 4,
      name: "Dr. Anil Verma",
      age: 48,
      condition: "Chronic Fatigue & Digestive Issues",
      duration: "5 months",
      rating: 5,
      story: "As a practicing physician, I was initially skeptical about integrative medicine. However, when conventional treatments failed to address my chronic fatigue and digestive problems, I sought help here. The comprehensive approach and personalized treatment plan restored my health completely.",
      results: ["Energy levels restored", "Digestive issues resolved", "Improved mental clarity", "Better work-life balance"],
      location: "Bangalore, Karnataka"
    },
    {
      id: 5,
      name: "Sunita Reddy",
      age: 38,
      condition: "Autoimmune Thyroiditis",
      duration: "7 months",
      rating: 5,
      story: "Hashimoto's thyroiditis was affecting every aspect of my life. The functional medicine approach here identified triggers and deficiencies that conventional doctors missed. Through targeted nutrition, supplements, and stress management, my antibody levels normalized.",
      results: ["Thyroid antibodies normalized", "Energy levels improved", "Weight stabilized", "Hair loss stopped"],
      location: "Hyderabad, Telangana"
    },
    {
      id: 6,
      name: "Vikram Singh",
      age: 35,
      condition: "Anxiety & Panic Disorders",
      duration: "6 months",
      rating: 5,
      story: "Severe anxiety and panic attacks were controlling my life. The mind-body therapies, meditation practices, and herbal treatments have given me tools to manage anxiety naturally. I feel calm and confident for the first time in years.",
      results: ["Panic attacks eliminated", "Anxiety levels reduced by 90%", "Better sleep quality", "Improved relationships"],
      location: "Jaipur, Rajasthan"
    }
  ];

  const stats = [
    { icon: <Users className="h-8 w-8" />, value: "5000+", label: "Patients Treated" },
    { icon: <Heart className="h-8 w-8" />, value: "95%", label: "Success Rate" },
    { icon: <TrendingUp className="h-8 w-8" />, value: "85%", label: "Medication Reduction" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-healing/80 via-wellness/80 to-earth/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Real Stories, Real Transformations
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Discover how our integrative healthcare approach has transformed lives across India
            </p>
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Start Your Healing Journey
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-healing to-wellness rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-healing mb-2">{stat.value}</div>
                <div className="text-lg text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Stories */}
      <section className="py-16 bg-gradient-to-r from-healing-light to-wellness-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Patient Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              Real experiences from patients who transformed their health with our integrative approach
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredStories.map((story) => (
              <Card key={story.id} className="border-healing/20 hover:shadow-xl transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <CardTitle className="text-xl text-healing">{story.name}, {story.age}</CardTitle>
                      <CardDescription className="text-lg font-semibold text-foreground">
                        {story.condition}
                      </CardDescription>
                      <div className="text-sm text-muted-foreground mt-1">
                        {story.location} • Treatment Duration: {story.duration}
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(story.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <Quote className="h-8 w-8 text-healing mb-3" />
                    <blockquote className="text-muted-foreground italic leading-relaxed">
                      "{story.story}"
                    </blockquote>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-healing mb-3">Treatment Results:</h4>
                    <ul className="space-y-2">
                      {story.results.map((result, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center">
                          <TrendingUp className="h-4 w-4 text-healing mr-2 flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Your Success Story Starts Here
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of patients who have transformed their health with our integrative approach
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/drdharmeshshah/consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="xl" className="bg-white text-healing hover:bg-white/90">
                Book Your Consultation
              </Button>
            </a>
            {/* <Button variant="outline" size="xl" className="border-white text-white hover:bg-white/10">
              Learn About Our Approach
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatientStoriesPage;
