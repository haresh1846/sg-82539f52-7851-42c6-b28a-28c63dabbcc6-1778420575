import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import {
  MapPin,
  Bed,
  Bath,
  Maximize,
  Calendar,
  Heart,
  Share2,
  Phone,
  Mail,
  Building2,
  CheckCircle2,
  Video,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import Link from "next/link";

type Property = Tables<"properties">;

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id && typeof id === "string") {
      fetchProperty(id);
    }
  }, [id]);

  const fetchProperty = async (propertyId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("id", propertyId)
      .single();

    if (error) {
      console.error("Error fetching property:", error);
    } else {
      setProperty(data);
    }
    setLoading(false);
  };

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property) return;

    setSubmitting(true);
    const { error } = await supabase.from("inquiries").insert({
      property_id: property.id,
      name: inquiryForm.name,
      email: inquiryForm.email,
      phone: inquiryForm.phone,
      message: inquiryForm.message,
    });

    if (error) {
      console.error("Error submitting inquiry:", error);
      alert("Error submitting inquiry. Please try again.");
    } else {
      alert("Inquiry submitted successfully! We'll be in touch soon.");
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
    }
    setSubmitting(false);
  };

  const toggleSaved = () => {
    setSaved(!saved);
    // In production, this would save to database via authentication
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: property?.description || "",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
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

  if (!property) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-serif font-bold mb-4">Property not found</h1>
          <Link href="/listings">
            <Button>Back to Listings</Button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO
        title={`${property.title} - Skyline Estates`}
        description={property.description || `Luxury ${property.property_type} in ${property.location}`}
      />
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Image Gallery */}
        <section className="bg-black">
          <div className="container py-8">
            <Carousel className="w-full max-w-5xl mx-auto">
              <CarouselContent>
                {property.images?.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-video relative">
                      <img
                        src={image}
                        alt={`${property.title} - Image ${index + 1}`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </section>

        {/* Property Details */}
        <section className="py-12">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                        {property.title}
                      </h1>
                      <p className="flex items-center text-muted-foreground text-lg">
                        <MapPin className="h-5 w-5 mr-2" />
                        {property.location}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" onClick={toggleSaved}>
                        <Heart className={saved ? "fill-current text-red-500" : ""} />
                      </Button>
                      <Button variant="outline" size="icon" onClick={handleShare}>
                        <Share2 />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <Badge variant="secondary" className="text-base px-4 py-2">
                      {property.property_type}
                    </Badge>
                    {property.status && (
                      <Badge className="bg-accent text-accent-foreground text-base px-4 py-2">
                        {property.status}
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <Bed className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{property.bedrooms} Bedrooms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{property.bathrooms} Bathrooms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{property.sqft?.toLocaleString()} sqft</span>
                    </div>
                    {property.year_built && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">Built {property.year_built}</span>
                      </div>
                    )}
                  </div>

                  <div className="text-3xl font-serif font-bold text-primary mb-6">
                    ${property.price.toLocaleString()}
                  </div>
                </div>

                <Separator />

                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>

                <Separator />

                {property.amenities && property.amenities.length > 0 && (
                  <>
                    <div>
                      <h2 className="font-serif text-2xl font-bold mb-4">Amenities</h2>
                      <div className="grid md:grid-cols-2 gap-3">
                        {property.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-accent" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <Separator />
                  </>
                )}

                {/* Virtual Tour */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Video className="h-8 w-8 text-accent" />
                        <div>
                          <h3 className="font-serif text-xl font-semibold mb-1">
                            Virtual Tour Available
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Experience this property from anywhere
                          </p>
                        </div>
                      </div>
                      <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Start Tour
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Contact Agent Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">Schedule a Visit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleInquiry} className="space-y-4">
                      <Input
                        placeholder="Your Name"
                        value={inquiryForm.name}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, name: e.target.value })
                        }
                        required
                      />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        value={inquiryForm.email}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, email: e.target.value })
                        }
                        required
                      />
                      <Input
                        type="tel"
                        placeholder="Phone Number"
                        value={inquiryForm.phone}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, phone: e.target.value })
                        }
                        required
                      />
                      <Textarea
                        placeholder="Your Message"
                        rows={4}
                        value={inquiryForm.message}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, message: e.target.value })
                        }
                        required
                      />
                      <Button
                        type="submit"
                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                        disabled={submitting}
                      >
                        {submitting ? "Submitting..." : "Request Visit"}
                      </Button>
                    </form>

                    <Separator className="my-6" />

                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Phone className="h-4 w-4 mr-2" />
                        Call: (555) 123-4567
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Mail className="h-4 w-4 mr-2" />
                        Email Agent
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Property Features */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">Property Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Property ID:</span>
                      <span className="font-medium">{property.id.slice(0, 8)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">{property.property_type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-medium">{property.status || "Available"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Garage:</span>
                      <span className="font-medium">{property.garage_spaces || 0} Cars</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}