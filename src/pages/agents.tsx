import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, Award, MapPin } from "lucide-react";
import { SEO } from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";

interface Agent {
  id: string;
  full_name: string;
  avatar_url: string;
  title: string;
  bio: string;
  phone: string;
  properties_sold: number;
  years_experience: number;
  specialty: string[];
}

export default function Agents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    // In a real app, this would join profiles and agents tables
    // For this demo, we'll fetch from agents and profiles
    const { data: agentsData, error } = await supabase
      .from("agents")
      .select("*, profiles(full_name, avatar_url)");

    if (error) {
      console.error("Error fetching agents:", error);
    } else if (agentsData) {
      const formattedAgents = agentsData.map((agent: any) => ({
        ...agent,
        full_name: agent.profiles?.full_name || "Unknown Agent",
        avatar_url: agent.profiles?.avatar_url || "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256",
      }));
      setAgents(formattedAgents);
    }
    setLoading(false);
  };

  return (
    <>
      <SEO
        title="Our Luxury Agents - Skyline Estates"
        description="Meet our team of elite real estate professionals dedicated to finding your perfect luxury home."
      />
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Our Elite Agents
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Expert guidance from the industry's most successful luxury real estate professionals.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse h-[500px]" />
                ))}
              </div>
            ) : agents.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="text-2xl font-serif mb-2">No agents found</h3>
                <p className="text-muted-foreground">Our team directory is being updated.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {agents.map((agent) => (
                  <Card key={agent.id} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="aspect-[4/5] relative">
                      <img
                        src={agent.avatar_url}
                        alt={agent.full_name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <h3 className="font-serif text-2xl font-bold mb-1">{agent.full_name}</h3>
                        <p className="text-white/80 font-medium">{agent.title}</p>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex gap-4 mb-6">
                        <div className="text-center flex-1 border-r">
                          <div className="font-serif text-2xl font-bold text-primary">
                            {agent.properties_sold || 0}
                          </div>
                          <div className="text-xs text-muted-foreground uppercase tracking-wider">Properties Sold</div>
                        </div>
                        <div className="text-center flex-1">
                          <div className="font-serif text-2xl font-bold text-primary">
                            {agent.years_experience || 0}
                          </div>
                          <div className="text-xs text-muted-foreground uppercase tracking-wider">Years Exp.</div>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-3 mb-6">
                        {agent.bio}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {agent.specialty?.slice(0, 3).map((spec, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {spec}
                          </Badge>
                        ))}
                      </div>

                      <div className="space-y-3 pt-6 border-t">
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                          <Mail className="w-4 h-4 mr-2" />
                          Contact Agent
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Agent
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}