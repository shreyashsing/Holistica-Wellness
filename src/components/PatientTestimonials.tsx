import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  name: string;
  location: string;
  condition: string;
  specialties: string[];
  testimonial: string;
  rating: number;
}

interface PatientTestimonialsProps {
  specialtyFilter?: string;
  maxItems?: number;
  showTitle?: boolean;
}

const PatientTestimonials = ({ 
  specialtyFilter, 
  maxItems = 6, 
  showTitle = true 
}: PatientTestimonialsProps) => {
  const allTestimonials: Testimonial[] = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      condition: "Type 2 Diabetes",
      specialties: ["Diabetes", "Nutrition"],
      testimonial: "Dr. Dharmesh's integrative approach transformed my diabetes management. His personalized nutrition plan and Ayurvedic treatments helped me reduce my medication by 50% while feeling more energetic than I have in years.",
      rating: 5
    },
    {
      name: "Arun Patel",
      location: "Surat",
      condition: "Thyroid Imbalance",
      specialties: ["Thyroid", "Hormonal Health"],
      testimonial: "I struggled with thyroid issues for years, but Dr. Dharmesh's holistic approach made a significant difference. The combination of Ayurveda, diet, and lifestyle changes helped me regain my energy and balance.",
      rating: 5
    },
    {
      name: "Sneha Kapoor",
      location: "Indore",
      condition: "Chronic Fatigue",
      specialties: ["Fatigue", "Energy Enhancement"],
      testimonial: "Dr. Dharmesh's treatments revitalized me! I had been battling chronic fatigue, but his personalized therapies and guidance have given me a new lease on life. I feel energetic and ready to take on the world.",
      rating: 5
    },
    {
      name: "Amit Verma",
      location: "Kanpur",
      condition: "Digestive Issues",
      specialties: ["Digestive Disorders", "Gut Health"],
      testimonial: "I had been suffering from digestive issues for years and had tried everything without success. Dr. Dharmesh's holistic approach, including dietary changes and Ayurvedic treatments, has made a world of difference. I feel so much better!",
      rating: 5
    },
    {
      name: "Divya Nair",
      location: "Nagpur",
      condition: "Stress & Anxiety",
      specialties: ["Stress Management", "Mental Health"],
      testimonial: "Dr. Dharmesh's stress management techniques and therapies have been a game-changer for me. I'm now able to manage my stress and anxiety levels effectively, leading to a happier and healthier life.",
      rating: 5
    },
    {
      name: "Kunal Singh",
      location: "Bhopal",
      condition: "Weight Management",
      specialties: ["Obesity", "Metabolic Health"],
      testimonial: "Dr. Dharmesh's weight management program is fantastic! His personalized approach, combining nutrition, exercise, and Ayurvedic treatments, has helped me lose weight and keep it off. I feel healthier and more confident than ever before.",
      rating: 5
    },
    {
      name: "Nisha Reddy",
      location: "Visakhapatnam",
      condition: "PCOS",
      specialties: ["PCOS", "Hormonal Balance"],
      testimonial: "Dr. Dharmesh's holistic approach to PCOS has been life-changing. His treatments have helped regulate my cycles, improve my skin, and boost my overall well-being. I'm so grateful for his expertise and care.",
      rating: 5
    },
    {
      name: "Rohan Gupta",
      location: "Varanasi",
      condition: "Sleep Issues",
      specialties: ["Insomnia", "Sleep Therapy"],
      testimonial: "I had been struggling with sleep issues for years, but Dr. Dharmesh's sleep therapy program has worked wonders. I'm now able to fall asleep easily and enjoy a full night's rest. Thank you, Dr. Dharmesh!",
      rating: 5
    },
    {
      name: "Shweta Mishra",
      location: "Raipur",
      condition: "Joint Pain",
      specialties: ["Arthritis", "Pain Management"],
      testimonial: "Dr. Dharmesh's joint pain management program has been a lifesaver. His holistic approach, including Ayurvedic treatments and physical therapy, has significantly reduced my pain and improved my mobility.",
      rating: 5
    },
    {
      name: "Gaurav Sharma",
      location: "Patna",
      condition: "Hypertension",
      specialties: ["Hypertension", "Heart Health"],
      testimonial: "Dr. Dharmesh's hypertension management program has helped me lower my blood pressure naturally. His guidance on diet, exercise, and stress management has made a huge difference in my health.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      condition: "Hypertension & Stress",
      specialties: ["Hypertension", "Stress Management"],
      testimonial: "The combination of meditation, yoga therapy, and lifestyle modifications helped me naturally lower my blood pressure. Dr. Shah's holistic approach addressed both my physical and mental well-being.",
      rating: 5
    },
    {
      name: "Anita Patel",
      location: "Ahmedabad",
      condition: "PCOD",
      specialties: ["PCOD", "Hormonal Balance"],
      testimonial: "After struggling with PCOD for years, Dr. Dharmesh's integrated treatment plan helped regulate my hormones naturally. I've lost weight, my cycles are regular, and I feel like myself again.",
      rating: 5
    },
    {
      name: "Vikram Singh",
      location: "Pune",
      condition: "Chronic Back Pain",
      specialties: ["Chronic Pain", "Physical Therapy"],
      testimonial: "Years of chronic back pain were resolved through Dr. Shah's comprehensive approach combining Ayurveda, physical therapy, and lifestyle changes. I'm now pain-free and back to my active lifestyle.",
      rating: 5
    },
    {
      name: "Meera Joshi",
      location: "Bangalore",
      condition: "Digestive Issues",
      specialties: ["Digestive Disorders", "Ayurveda"],
      testimonial: "My chronic digestive problems disappeared within three months of following Dr. Dharmesh's personalized protocol. The Ayurvedic medicines and dietary changes made all the difference.",
      rating: 5
    },
    {
      name: "Arjun Gupta",
      location: "Chennai",
      condition: "Anxiety & Insomnia",
      specialties: ["Mental Health", "Insomnia"],
      testimonial: "Dr. Shah's holistic treatment for my anxiety and sleep issues was life-changing. The meditation practices and natural supplements helped me find peace and get restful sleep naturally.",
      rating: 5
    },
    {
      name: "Sunita Mehta",
      location: "Kolkata",
      condition: "Thyroid Disorder",
      specialties: ["Thyroid", "Hormonal Health"],
      testimonial: "My thyroid levels normalized beautifully with Dr. Dharmesh's integrated approach. The combination of Ayurvedic herbs, dietary changes, and lifestyle modifications worked wonderfully.",
      rating: 5
    },
    {
      name: "Kiran Reddy",
      location: "Hyderabad",
      condition: "Rheumatoid Arthritis",
      specialties: ["Arthritis", "Autoimmune"],
      testimonial: "Living with rheumatoid arthritis became manageable thanks to Dr. Shah's comprehensive treatment plan. My joint pain reduced significantly, and I can enjoy daily activities again.",
      rating: 5
    },
    {
      name: "Deepak Agarwal",
      location: "Jaipur",
      condition: "Migraine",
      specialties: ["Migraine", "Neurological"],
      testimonial: "After years of debilitating migraines, Dr. Dharmesh's holistic approach gave me my life back. The frequency and intensity of my headaches reduced dramatically within weeks.",
      rating: 5
    },
    {
      name: "Kavitha Nair",
      location: "Kochi",
      condition: "Weight Management",
      specialties: ["Obesity", "Metabolic Health"],
      testimonial: "Dr. Shah's personalized weight management program helped me lose 25 kg sustainably. His focus on metabolic health and lifestyle changes created lasting results.",
      rating: 5
    },
    {
      name: "Manish Tiwari",
      location: "Lucknow",
      condition: "Asthma",
      specialties: ["Asthma", "Respiratory Health"],
      testimonial: "My asthma symptoms improved remarkably with Dr. Dharmesh's integrated treatment. The breathing exercises and herbal medicines reduced my dependence on inhalers significantly.",
      rating: 5
    },
    {
      name: "Ritu Bhanot",
      location: "Chandigarh",
      condition: "Autoimmune Condition",
      specialties: ["Autoimmune", "Immune System"],
      testimonial: "Dr. Shah's approach to treating my autoimmune condition was comprehensive and effective. My symptoms are well-controlled, and my quality of life has improved tremendously.",
      rating: 5
    }
  ];

  // Filter testimonials based on specialty if provided
  const filteredTestimonials = specialtyFilter 
    ? allTestimonials.filter(testimonial => 
        testimonial.specialties.some(specialty => 
          specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
        )
      )
    : allTestimonials;

  // Limit the number of testimonials displayed
  const displayedTestimonials = filteredTestimonials.slice(0, maxItems);

  if (displayedTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-br from-healing-light via-white to-wellness-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Patient Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real transformations from patients who experienced the power of integrative healing
            </p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedTestimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden border-healing/20 hover:shadow-xl transition-all duration-300 group bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="absolute top-4 right-4 text-healing/20 group-hover:text-healing/40 transition-colors">
                  <Quote className="h-8 w-8" />
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-healing text-healing" />
                  ))}
                </div>
                
                <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.testimonial}"
                </blockquote>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-healing">{testimonial.condition}</p>
                    <div className="flex flex-wrap gap-1">
                      {testimonial.specialties.map((specialty, specialtyIndex) => (
                        <Badge 
                          key={specialtyIndex} 
                          variant="secondary" 
                          className="text-xs bg-healing/10 text-healing hover:bg-healing/20"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatientTestimonials;
