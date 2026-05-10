import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/generated/oceanfront-estate-1.png')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20">
        <div className="max-w-3xl">
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
                Discover Your
                <br />
                <span className="text-accent">Dream Property</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl">
                Explore exclusive luxury estates, penthouses, and villas curated for the most discerning clientele.
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-card/95 backdrop-blur-sm p-4 md:p-6 rounded-lg shadow-xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <Input
                    placeholder="Enter location, property type..."
                    className="h-12 bg-background border-border"
                  />
                </div>
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8"
                  asChild
                >
                  <Link href="/listings">
                    <Search className="h-5 w-5 mr-2" />
                    Search Properties
                  </Link>
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center md:text-left">
                <div className="font-serif text-3xl md:text-4xl font-bold text-accent">500+</div>
                <div className="text-sm text-primary-foreground/80 mt-1">Properties Sold</div>
              </div>
              <div className="text-center md:text-left">
                <div className="font-serif text-3xl md:text-4xl font-bold text-accent">1,200+</div>
                <div className="text-sm text-primary-foreground/80 mt-1">Happy Clients</div>
              </div>
              <div className="text-center md:text-left">
                <div className="font-serif text-3xl md:text-4xl font-bold text-accent">25</div>
                <div className="text-sm text-primary-foreground/80 mt-1">Cities</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}