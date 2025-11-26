
import { Heart, Target, Users, Star, Award, Building2, MapPin, Phone, Mail, Shield, Lightbulb, HandHeart, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ContactForm from "@/components/ContactForm";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
       
        <div className="absolute inset-0 bg-gradient-to-br from-healing/80 to-wellness/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <img 
                src="/lovable-uploads/4a42449c-6c09-4a43-9d95-13bbdd204cb3.png" 
                alt="Holistica World Logo" 
                className="h-24 w-auto"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              About Holistica World
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Integrative Medical Center combining the best of Modern Medicine and Ayurveda for comprehensive healing
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Holistica World was born from a vision to bridge the gap between modern medical science and ancient healing wisdom. Founded by a team of dedicated healthcare professionals who witnessed the limitations of treating symptoms alone, we embarked on a journey to create a truly integrative approach to healthcare.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our founders recognized that true healing requires addressing the root causes of illness while nurturing the mind, body, and spirit. This philosophy led to the development of our comprehensive programs that combine evidence-based medicine with time-tested Ayurvedic principles.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, we continue to evolve our approach, integrating the latest scientific research with ancient wisdom to provide personalized, effective healthcare solutions that transform lives.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/lovable-uploads/dd49e7a7-e8d4-4eb6-82d6-97c9e5030976.png" 
                alt="Our healing environment" 
                className="rounded-lg shadow-soft"
              />
              <img 
                src="/lovable-uploads/7ad1fa2e-684c-481a-a621-b00261a8eb3e.png" 
                alt="Modern medical facilities" 
                className="rounded-lg shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 border-healing/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-healing rounded-full flex items-center justify-center mr-4">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-healing">Our Vision</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To create a world where healthcare is truly holistic, addressing not just symptoms but the complete well-being of every individual. We envision a future where integrative medicine becomes the standard of care, empowering people to achieve optimal health through the harmony of ancient wisdom and modern science.
              </p>
            </Card>

            <Card className="p-8 border-healing/20 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-wellness rounded-full flex items-center justify-center mr-4">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-wellness">Our Mission</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To provide comprehensive, personalized healthcare that treats the root cause of illness while promoting long-term wellness. We are committed to integrating the best of modern medicine with traditional healing practices, ensuring each patient receives care that honors their unique needs and supports their journey to optimal health.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground">
              The fundamental principles that drive everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Integrity",
                description: "We uphold the highest standards of honesty, transparency, and ethical practice in all our interactions and treatments.",
                icon: <Shield className="h-8 w-8" />
              },
              {
                title: "Compassion",
                description: "We approach every patient with empathy, understanding, and genuine care for their wellbeing and healing journey.",
                icon: <HandHeart className="h-8 w-8" />
              },
              {
                title: "Excellence",
                description: "We strive for the highest quality in everything we do, continuously improving our knowledge and treatment methods.",
                icon: <Star className="h-8 w-8" />
              },
              {
                title: "Innovation",
                description: "We embrace new ideas and technologies while honoring traditional wisdom to provide cutting-edge healthcare solutions.",
                icon: <Lightbulb className="h-8 w-8" />
              },
              {
                title: "Collaboration",
                description: "We believe in the power of teamwork, working together with patients and colleagues to achieve optimal health outcomes.",
                icon: <Users className="h-8 w-8" />
              },
              {
                title: "Holistic Care",
                description: "We treat the whole person - mind, body, and spirit - recognizing the interconnectedness of all aspects of health.",
                icon: <Heart className="h-8 w-8" />
              }
            ].map((value, index) => (
              <Card key={index} className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 text-center">
                <div className="text-healing mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 bg-healing-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Philosophy
            </h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide our approach to healing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Holistic Healing",
                description: "We believe true healing occurs when mind, body, and spirit are in harmony. Our treatments address all aspects of human health.",
                icon: <Heart className="h-8 w-8" />
              },
              {
                title: "Root Cause Medicine",
                description: "Rather than just treating symptoms, we investigate and address the underlying causes of illness for lasting results.",
                icon: <Target className="h-8 w-8" />
              },
              {
                title: "Personalized Care",
                description: "Every individual is unique. We create customized treatment plans based on each person's specific needs and constitution.",
                icon: <Users className="h-8 w-8" />
              },
              {
                title: "Evidence-Based Integration",
                description: "We combine ancient wisdom with modern scientific research to provide the most effective treatments available.",
                icon: <Star className="h-8 w-8" />
              },
              {
                title: "Preventive Approach",
                description: "We focus on maintaining health and preventing disease through lifestyle optimization and early intervention.",
                icon: <Shield className="h-8 w-8" />
              },
              {
                title: "Compassionate Care",
                description: "We treat each patient with dignity, respect, and compassion, creating a supportive environment for healing.",
                icon: <Heart className="h-8 w-8" />
              }
            ].map((principle, index) => (
              <Card key={index} className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 text-center">
                <div className="text-healing mb-4">
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{principle.title}</h3>
                <p className="text-muted-foreground">{principle.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery of Flagship Center */}
      <section className="py-16 bg-gradient-to-r from-healing-light to-wellness-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Flagship Center
            </h2>
            <p className="text-xl text-muted-foreground">
              A healing sanctuary designed for comprehensive wellness
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                image: "/lovable-uploads/ef7e4e17-20c2-4afb-baa3-3a0ccab0920a.png",
                title: "Meditation Hall",
                description: "Peaceful space for mindfulness and spiritual healing"
              },
              {
                image: "/lovable-uploads/dd49e7a7-e8d4-4eb6-82d6-97c9e5030976.png",
                title: "Consultation Room",
                description: "Comfortable environment for personalized care"
              },
              {
                image: "/lovable-uploads/7ad1fa2e-684c-481a-a621-b00261a8eb3e.png",
                title: "Treatment Suite",
                description: "Modern facilities with traditional healing elements"
              },
              {
                image: "/lovable-uploads/11b087f8-a9ee-442a-bbaf-6c1dbbd67406.png",
                title: "Wellness Corridor",
                description: "Thoughtfully designed spaces for healing journey"
              },
              {
                image: "/lovable-uploads/d54fa3dc-d309-4adf-98e8-21d43cab260e.png",
                title: "Ayurveda Chamber",
                description: "Traditional setup for authentic Ayurvedic treatments"
              },
              {
                image: "/lovable-uploads/de54863c-b238-4863-9158-e74c23be58d2.png",
                title: "Relaxation Lounge",
                description: "Comfortable space for recovery and reflection"
              }
            ].map((space, index) => (
              <Card key={index} className="overflow-hidden border-healing/20 hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={space.image} 
                    alt={space.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-bold text-white mb-1">{space.title}</h3>
                    <p className="text-sm text-white/90">{space.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground">
              Dedicated professionals committed to your healing journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Founder */}
            <Card className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 text-center lg:col-span-4">
              <div className="w-32 h-32 mx-auto mb-6 overflow-hidden rounded-full">
                <img 
                  src="/lovable-uploads/ac193cd3-4200-41d4-b074-95c36e8f28c0.png" 
                  alt="Dr. Dharmesh Shah"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Dr. Dharmesh Shah</h3>
              <p className="text-healing font-medium mb-3">Founder & Director, Holistica World</p>
              <p className="text-muted-foreground text-center max-w-4xl mx-auto leading-relaxed">
                Dr Dharmesh Shah is M.B.B.S, Consultant Child Psychiatrist, Art Psychotherapist, Sound Therapist and Life Coach. 
                Increasing life style diseases and various life threatening disorders were perceived as quite painful that 
                compelled Dr Shah to think of center that provides holistic healing of body, mind and soul. That was the birth of 
                HOLISTICA WORLD in 2015. Holistica World is India's first scientific lifestyle management and disease reversal 
                center with an aim to offer global level holistic health care services under one roof. An amalgamation of modern 
                medical science, human psyche, alternative healing therapies and vedic science.
              </p>
            </Card>

            {/* Department Heads */}
            <Card className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 text-center">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                <img 
                  src="/lovable-uploads/62ea325f-5912-4db2-86fc-1be2763fb5d5.png" 
                  alt="Dr. Jigisha Patel"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Dr. Jigisha Patel</h3>
              <p className="text-healing font-medium mb-1">Head of Ayurveda Department</p>
              <p className="text-sm text-muted-foreground">
                With a B.A.MS degree and over 22 years of experience in Ayurveda, Dr. Jigisha Patel leads our Ayurveda 
                Department with expertise in treating chronic diseases.
              </p>
            </Card>

            <Card className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 text-center">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                <img 
                  src="/lovable-uploads/62ea325f-5912-4db2-86fc-1be2763fb5d5.png" 
                  alt="Dr. Divyang Patel"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Dr. Divyang Patel</h3>
              <p className="text-healing font-medium mb-1">Head of Physiotherapy Department</p>
              <p className="text-sm text-muted-foreground">
                Dr.Divyang Patel, with a bachelor's degree in Physiotherapy and 7+ years of experience, specializes in 
                Preventive Physiotherapy and Rehabilitation.
              </p>
            </Card>

            <Card className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 text-center">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                <img 
                  src="/lovable-uploads/62ea325f-5912-4db2-86fc-1be2763fb5d5.png" 
                  alt="Neeta Gamit"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Neeta Gamit</h3>
              <p className="text-healing font-medium mb-1">Head of Yoga Department</p>
              <p className="text-sm text-muted-foreground">
                Neeta Gamit, a Masters in Yoga with 15 years of experience, specializes in disease-specific breathing 
                techniques, mudras, asanas, and mantra chanting.
              </p>
            </Card>

            {/* Team Photo */}
            <Card className="p-6 border-healing/20 hover:shadow-xl transition-all duration-300 lg:col-span-4">
              <div className="w-full h-64 overflow-hidden rounded-lg mb-4">
                <img 
                  src="/lovable-uploads/85909c90-1622-4f27-9419-092b6e2f86f2.png" 
                  alt="Holistica World Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 text-center">Our Complete Team</h3>
              <p className="text-muted-foreground text-center">
                Our dedicated team of healthcare professionals working together to provide comprehensive, integrative care for all our patients.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gradient-to-r from-healing to-wellness">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Visit Our Center
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 p-6 rounded-lg">
              <MapPin className="h-8 w-8 text-white mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-2">Address</h3>
              <p className="text-white/90">
                Holistica World<br />
                415 Atlanta Shoppers, Vesu<br />
                Gujarat, India
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg">
              <Phone className="h-8 w-8 text-white mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-2">Contact</h3>
              <p className="text-white/90 mb-2">
                Phone: <a href="tel:+919173878263" className="hover:underline">091738 78263</a>
              </p>
              <p className="text-white/90">
                Email: <a href="mailto:holisticaworld@gmail.com" className="hover:underline">holisticaworld@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
