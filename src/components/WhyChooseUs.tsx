import { Award, Shield, TrendingUp, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Premium Selection",
      description: "Curated portfolio of the finest luxury properties in prime locations worldwide.",
    },
    {
      icon: Users,
      title: "Expert Agents",
      description: "Dedicated specialists with deep market knowledge and decades of combined experience.",
    },
    {
      icon: Shield,
      title: "Trusted Service",
      description: "Confidential transactions with the highest standards of professionalism and integrity.",
    },
    {
      icon: TrendingUp,
      title: "Market Insights",
      description: "Data-driven analysis and exclusive market intelligence to inform your decisions.",
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Why Choose Skyline Estates
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Experience unparalleled service and expertise in luxury real estate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border hover:border-accent transition-colors duration-300 group"
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}