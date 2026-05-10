import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageSquare, User, LogOut } from "lucide-react";
import { SEO } from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import { useRouter } from "next/router";
import type { Tables } from "@/integrations/supabase/types";
import Link from "next/link";

type Property = Tables<"properties">;
type Inquiry = Tables<"inquiries">;

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [savedProperties, setSavedProperties] = useState<Property[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      router.push("/login");
      return;
    }

    setUser(session.user);
    await Promise.all([
      fetchSavedProperties(session.user.id),
      fetchInquiries(session.user.id)
    ]);
    setLoading(false);
  };

  const fetchSavedProperties = async (userId: string) => {
    const { data, error } = await supabase
      .from("saved_properties")
      .select("*, properties(*)")
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching saved properties:", error);
    } else {
      const properties = data?.map((sp: any) => sp.properties).filter(Boolean) || [];
      setSavedProperties(properties);
    }
  };

  const fetchInquiries = async (userId: string) => {
    const { data, error } = await supabase
      .from("inquiries")
      .select("*, properties(title)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching inquiries:", error);
    } else {
      setInquiries(data || []);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO
        title="My Dashboard - Skyline Estates"
        description="Manage your saved properties, inquiries, and account settings."
      />
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                  Welcome back, {user?.user_metadata?.full_name || "User"}
                </h1>
                <p className="text-lg opacity-90">
                  Manage your properties and inquiries
                </p>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary w-fit"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-serif font-bold">{savedProperties.length}</div>
                    <div className="text-sm text-muted-foreground">Saved Properties</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-serif font-bold">{inquiries.length}</div>
                    <div className="text-sm text-muted-foreground">Inquiries Sent</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <User className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-serif font-bold">Active</div>
                    <div className="text-sm text-muted-foreground">Account Status</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="saved" className="space-y-8">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="saved">Saved Properties</TabsTrigger>
                <TabsTrigger value="inquiries">My Inquiries</TabsTrigger>
              </TabsList>

              <TabsContent value="saved" className="space-y-6">
                {savedProperties.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="font-serif text-xl font-semibold mb-2">No saved properties yet</h3>
                      <p className="text-muted-foreground mb-6">
                        Start browsing our luxury listings to save your favorites
                      </p>
                      <Link href="/listings">
                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                          Browse Properties
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedProperties.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="inquiries" className="space-y-6">
                {inquiries.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="font-serif text-xl font-semibold mb-2">No inquiries yet</h3>
                      <p className="text-muted-foreground mb-6">
                        Contact us about properties you're interested in
                      </p>
                      <Link href="/contact">
                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                          Contact Us
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {inquiries.map((inquiry) => (
                      <Card key={inquiry.id}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="font-serif text-lg font-semibold mb-1">
                                {(inquiry as any).properties?.title || "General Inquiry"}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {new Date(inquiry.created_at!).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                            </div>
                            <Badge variant={inquiry.status === "pending" ? "secondary" : "default"}>
                              {inquiry.status || "pending"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-4">{inquiry.message}</p>
                          <div className="flex gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Email:</span>{" "}
                              <span className="font-medium">{inquiry.email}</span>
                            </div>
                            {inquiry.phone && (
                              <div>
                                <span className="text-muted-foreground">Phone:</span>{" "}
                                <span className="font-medium">{inquiry.phone}</span>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}