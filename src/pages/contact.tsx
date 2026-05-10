import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us - Skyline Estates"
        description="Get in touch with Skyline Estates for your luxury real estate needs."
      />
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Our team of dedicated professionals is ready to assist you with your luxury real estate needs.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-3xl font-bold mb-6">Send us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Whether you're looking to buy, sell, or simply inquire about the current market, we're here to provide expert guidance.
                </p>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">First Name</label>
                      <Input placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Last Name</label>
                      <Input placeholder="Doe" required />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input type="email" placeholder="john@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone</label>
                      <Input type="tel" placeholder="(555) 123-4567" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea placeholder="How can we assist you?" rows={6} required />
                  </div>
                  <Button type="submit" size="lg" className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info & Offices */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold mb-6">Our Global Offices</h2>
                  <div className="space-y-6">
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="font-serif text-xl font-bold mb-4">New York Headquarters</h3>
                        <div className="space-y-3 text-muted-foreground">
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span>100 Park Avenue, Suite 4500<br/>New York, NY 10017</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-primary shrink-0" />
                            <span>+1 (212) 555-0198</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-primary shrink-0" />
                            <span>nyc@skylineestates.com</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-primary shrink-0" />
                            <span>Mon - Fri, 9:00 AM - 6:00 PM EST</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <h3 className="font-serif text-xl font-bold mb-4">London Office</h3>
                        <div className="space-y-3 text-muted-foreground">
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span>15 Berkeley Square<br/>Mayfair, London W1J 6BD</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-primary shrink-0" />
                            <span>+44 20 7123 4567</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-primary shrink-0" />
                            <span>london@skylineestates.com</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}