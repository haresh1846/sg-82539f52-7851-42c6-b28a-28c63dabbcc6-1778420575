import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Award, Target, Users, Shield, TrendingUp, Key } from "lucide-react";
import { SEO } from "@/components/SEO";
import Link from "next/link";

export default function About() {
  return (
    <>
      <SEO
        title="About Skyline Estates - Luxury Real Estate"
        description="Learn about our commitment to excellence in luxury real estate, our history, and our core values."
      />
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-primary" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-overlay" />
          <div className="container relative text-center text-primary-foreground">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold mb-6">
              Redefining Luxury Living
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 font-serif">
              Since 1998, Skyline Estates has been the premier destination for extraordinary properties and unparalleled service.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Legacy of Excellence</h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  Skyline Estates was founded on a simple but powerful premise: luxury real estate requires a level of service and expertise that goes beyond the transaction. We believe in building lasting relationships and providing an exceptional experience tailored to the unique needs of our elite clientele.
                </p>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  With a curated portfolio of the world's most magnificent properties and a team of seasoned professionals, we have established ourselves as the definitive authority in premium real estate. Our global reach and local expertise ensure that whether you are acquiring a historic estate or a modern penthouse, you receive unmatched representation.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="border-l-2 border-accent pl-4">
                    <div className="font-serif text-4xl font-bold text-primary mb-1">$2B+</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Sales Volume</div>
                  </div>
                  <div className="border-l-2 border-accent pl-4">
                    <div className="font-serif text-4xl font-bold text-primary mb-1">25+</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Global Markets</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200" 
                    alt="Luxury interior" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-white p-8 shadow-xl max-w-sm hidden md:block">
                  <h3 className="font-serif text-2xl font-bold mb-2">Our Vision</h3>
                  <p className="text-muted-foreground">To be the undisputed leader in luxury real estate, setting the standard for service, integrity, and results.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide every interaction and transaction.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Shield className="w-8 h-8 text-accent" />,
                  title: "Uncompromising Integrity",
                  desc: "We operate with absolute transparency and ethical standards in all our dealings."
                },
                {
                  icon: <Target className="w-8 h-8 text-accent" />,
                  title: "Exceptional Service",
                  desc: "Anticipating client needs and delivering solutions with discretion and efficiency."
                },
                {
                  icon: <Key className="w-8 h-8 text-accent" />,
                  title: "Exclusive Access",
                  desc: "Providing entry to off-market opportunities and the most sought-after properties globally."
                }
              ].map((value, idx) => (
                <div key={idx} className="bg-background p-8 rounded-lg shadow-sm border">
                  <div className="bg-primary/5 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    {value.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 text-center">
          <div className="container max-w-4xl">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Ready to find your dream property?</h2>
            <p className="text-xl text-muted-foreground mb-10">Our agents are ready to provide you with an unparalleled real estate experience.</p>
            <div className="flex justify-center gap-4">
              <Link href="/agents">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg h-14 px-8">Find an Agent</Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="text-lg h-14 px-8 border-primary text-primary hover:bg-primary/5">Contact Us</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}